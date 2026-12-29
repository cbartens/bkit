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
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` ""$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the variable form of decisions apply --by=owner gets the same verdict on all five hosts" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "decisions apply --by=owner asks in a managed run on Claude" | red | passed |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "writes the decisions apply --by=owner ask row for every CLI form" | red | passed |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner" | red | passed |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "generated host patterns match classifyShell on every host and fail on table drift" | red | passed |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs" | red | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict" | red | passed |
| 2 | `.bkit/core/engine/checks/before/files.integration.test.ts` "detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md" | red | passed |
| 6 | `.bkit/core/engine/install/shell-permissions.test.ts` "the rendered OpenCode config denies sudo bkit decisions apply --by=owner" | red | passed |
| 7 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory" | red | passed |
| 7 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "another prompt rule beside bkit's own --by=owner rows is still reported, and only it is counted" | red | passed |
| 7 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory" | red | passed |
| 8 | `.bkit/core/engine/install/shell-permissions.test.ts` "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs" | taken-over | passed |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" | red | passed |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the variable form of decisions apply --by=owner gets the same verdict on all five hosts" | red | passed |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md" | red | passed |
| 10 | `.bkit/core/engine/install/shell-permissions.test.ts` "the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone" | red | passed |
| 10 | `.bkit/core/engine/install/shell-permissions.test.ts` "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs" | red | passed |
| 10 | `.bkit/core/engine/install/shell-permissions.test.ts` "writes the decisions apply --by=owner ask row for every CLI form" | red | passed |
| 10 | `.bkit/core/engine/install/shell-permissions.test.ts` "generated host patterns match classifyShell on every host and fail on table drift" | red | passed |
| 10 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory" | red | passed |
| 10 | `.bkit/core/engine/checks/before/files.integration.test.ts` "detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json" | red | passed |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the owner-answer ask reason names an owner answer, not a production command" | red | passed |
| 12 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own" | red | passed |
| 12 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "an owner answer chained with a production command in a direct chat is refused, not asked as production alone" | red | passed |
| 13 | `.bkit/core/engine/install/shell-permissions.test.ts` "verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent" | red | passed |
| 15 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" | taken-over | passed |
| 16 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the owner-answer ask reason names an owner answer, not a production command" | red | passed |
| 14 | `.bkit/core/engine/install/shell-permissions.test.ts` "writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner" | taken-over | passed |
| 17 | `.bkit/core/engine/install/shell-permissions.test.ts` "the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit" | red | passed |
| 17 | `.bkit/core/engine/install/shell-permissions.test.ts` "verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches" | red | passed |
| 18 | `.bkit/core/engine/install/shell-permissions.test.ts` "the owner-answer ask rows ask for a quoted or variable --by value" | red | passed |
| 19 | `.bkit/core/engine/install/shell-permissions.test.ts` "the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms" | red | passed |
| 19 | `.bkit/core/engine/install/shell-permissions.test.ts` "the widened owner-answer ask rows still give no ask for a command that only quotes the phrase" | passed-accepted | passed |
| 20 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" | red | passed |
| 20 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` ""$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner" | red | passed |
| 20 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own" | red | passed |
| 20 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path" | red | passed |
| 20 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "the guard's bkit path lookup matches resolveBkitBinary for a pinned bkit, a PATH bkit and a worktree" | red | passed |
| 20 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the variable form of decisions apply --by=owner gets the same verdict on all five hosts" | red | passed |
| 20 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md" | red | passed |
| 20 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the owner-answer ask reason names an owner answer, not a production command" | red | passed |
| 20 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "decisions apply --by=owner asks in a managed run on Claude" | red | passed |
| 21 | `.bkit/core/engine/install/shell-permissions.test.ts` "generated host patterns match classifyShell on every host and fail on table drift" | red | passed |
| 21 | `.bkit/core/engine/install/shell-permissions.test.ts` "writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner" | red | passed |
| 21 | `.bkit/core/engine/install/shell-permissions.test.ts` "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs" | red | passed |
| 21 | `.bkit/core/engine/install/shell-permissions.test.ts` "writes the decisions apply --by=owner ask row for every CLI form" | red | passed |
| 21 | `.bkit/core/engine/install/shell-permissions.test.ts` "the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone" | red | passed |
| 21 | `.bkit/core/engine/install/shell-permissions.test.ts` "the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit" | red | passed |
| 21 | `.bkit/core/engine/install/shell-permissions.test.ts` "verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches" | red | passed |
| 21 | `.bkit/core/engine/install/shell-permissions.test.ts` "the owner-answer ask rows ask for a quoted or variable --by value" | red | passed |
| 21 | `.bkit/core/engine/install/shell-permissions.test.ts` "the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms" | red | passed |
| 21 | `.bkit/core/engine/install/shell-permissions.test.ts` "the owner-answer ask rows name only the standard form on Claude and on OpenCode" | red | passed |
| 22 | `.bkit/core/engine/install/shell-permissions.test.ts` "the rendered OpenCode config denies sudo bkit decisions apply --by=owner" | red | passed |
| 22 | `.bkit/core/engine/install/modules/index.integration.test.ts` "decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict" | red | passed |
| 22 | `.bkit/core/engine/checks/before/files.integration.test.ts` "detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json" | red | passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "on Codex the npx bkit owner answer is the standard form and every other spelling is refused with the npx retry command" | red | passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "managed sensitive-file owner answers ask on Claude and keep the Codex managed-run refusal" | red | passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "on Claude, Cursor, OpenCode and Antigravity the plain and npx bkit owner answers are still refused with the full-path retry command" | passed-accepted | passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path" | red | passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md" | red | passed |
| 26 | `.bkit/core/engine/install/shell-permissions.test.ts` "codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row and a prompt rule per --by=owner spelling, each with match and not_match examples" | red | passed |
| 26 | `.bkit/core/engine/install/shell-permissions.test.ts` "writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner" | red | passed |
| 26 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory" | red | passed |
| 24 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory" | taken-over | passed |
| 25 | `.bkit/core/engine/install/shell-permissions.test.ts` "the rendered OpenCode config denies sudo bkit decisions apply --by=owner" | taken-over | passed |
| 27 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" | taken-over | passed |
| 28 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` ""$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner" | taken-over | passed |
| 29 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the variable form of decisions apply --by=owner gets the same verdict on all five hosts" | taken-over | passed |
| 30 | `.bkit/core/engine/install/modules/index.integration.test.ts` "decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict" | taken-over | passed |
| 31 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own" | taken-over | passed |

## Gaps

None.

## Already landed

- Task 19 `.bkit/core/engine/install/shell-permissions.test.ts` "the widened owner-answer ask rows still give no ask for a command that only quotes the phrase" — passed at the group's red, and the tests step accepted it: a guard against over-widening; the current anchored rows already give no ask for quote-only commands; no red is due
- Task 23 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "on Claude, Cursor, OpenCode and Antigravity the plain and npx bkit owner answers are still refused with the full-path retry command" — passed at the group's red, and the tests step accepted it: existing standard-form refusal in classifyShell .bkit/core/hooks/guardrails-tiers.js:1463 satisfies the four non-Codex hosts; no red is due

## Taken over

- Task 8 `.bkit/core/engine/install/shell-permissions.test.ts` "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs", async () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
  -  expect([...rowsOf(claude.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
     const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
       permissions: { ask?: string[] };
     };
  -  expect([...rowsOf(rendered.permissions.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
  +  for (const rows of [rowsOf(claude.ask), rowsOf(rendered.permissions.ask)]) {
  +    expect(rows.length).toBeGreaterThan(0);
  +    expect(new Set(rows).size).toBe(rows.length);
  +    for (const row of BARE_OWNER_ASK_ROWS) expect(rows, row).not.toContain(row);
  +    for (const row of rows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
  +  }
  +  expect([...rowsOf(rendered.permissions.ask)].sort()).toEqual([...rowsOf(claude.ask)].sort());
   
     const opencodeBash = perms.buildOpencodeShellPermissions();
     expect(Object.keys(opencodeBash)).not.toContain("curl *");
     expect(Object.keys(opencodeBash)).not.toContain("wget *");
     const effects = Object.entries(opencodeBash);
     const askGlobs = effects.filter(([, effect]) => effect === "ask").map(([glob]) => glob);
     expect(askGlobs.length).toBeGreaterThan(0);
     for (const glob of askGlobs) {
  -    expect(glob, `OpenCode ask glob ${glob}`).toMatch(/decisions apply .*--by[= ]owner/);
  +    expect(glob, `OpenCode ask glob ${glob}`).toMatch(ANCHORED_OWNER_ASK_GLOB);
  +    expect(glob, `OpenCode ask glob ${glob}`).toMatch(STANDARD_OWNER_ASK_GLOB);
  +    expect(glob.startsWith("*"), `OpenCode ask glob ${glob} starts with a bare *`).toBe(false);
     }
     expect(
       effects.filter(([, effect]) => effect !== "ask").every(([, effect]) => effect === "deny"),
     ).toBe(true);
  -  // the ask globs come after the deny globs
  -  const keys = Object.keys(opencodeBash);
  -  const lastDeny = keys.map((k) => opencodeBash[k]).lastIndexOf("deny");
  -  const firstAsk = keys.map((k) => opencodeBash[k]).indexOf("ask");
  -  expect(firstAsk).toBeGreaterThan(lastDeny);
  +  // OpenCode takes the last matching glob, so every ask glob comes before the first deny glob
  +  const effectOrder = Object.values(opencodeBash);
  +  const lastAsk = effectOrder.lastIndexOf("ask");
  +  const firstDeny = effectOrder.indexOf("deny");
  +  expect(firstDeny).toBeGreaterThanOrEqual(0);
  +  expect(lastAsk).toBeLessThan(firstDeny);
  +  // only the standard form asks; the bare form is left to the guard, which refuses it
  +  expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("allow");
  +  expect(
  +    evaluateOpencodeBash(opencodeBash, '"/repo/node_modules/.bin/bkit" decisions apply --by=owner'),
  +  ).toBe("ask");
  +  expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
  +  expect(
  +    evaluateOpencodeBash(
  +      opencodeBash,
  +      'sudo "/repo/node_modules/.bin/bkit" decisions apply --by=owner',
  +    ),
  +  ).toBe("deny");
  +  // bkit's own Claude ask rows name only the standard form, never a bare `*`
  +  for (const row of rowsOf(claude.ask)) {
  +    expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
  +    expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
  +  }
     expect(perms.verifyShellPermissionParity()).toEqual([]);
   });
  ```

- Task 9 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" — taken over from Task 1; recorded `red` after the rewrite

  ```diff
   it("decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity", () => {
     const hostRule = ownerAskHostRuleHosts();
     // Antigravity cannot prompt, so no verification lifts its refusal.
     expect(hostRule.has("antigravity")).toBe(false);
  +  // Cursor has no passing verification run, so its managed-run refusal stays
  +  expect(hostRule.has("cursor")).toBe(false);
  +  const repo = ownerAnswerRepo();
  +  const bkit = resolveBkitBinary(repo);
  +  const standard = [
  +    standardOwnerAnswer(bkit),
  +    standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
  +    `cd "${repo}" && ${standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A")}`,
  +  ];
  +  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
  +    classifyShell: Classify;
  +  };
  +  const verdictOf = (command: string, host: string, mode: GuardMode) =>
  +    ownerVerdictRow(classifyShell, repo, command, host, mode);
     for (const host of ALL_HOSTS) {
       for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
         const expected = expectedOwnerApply(host, mode, hostRule);
  -      expect(productionTiers(OWNER_APPLY_FORMS, host, mode), `${host} in ${mode}`).toEqual(
  -        OWNER_APPLY_FORMS.map((command) => ({ command, ...expected })),
  -      );
  +      // the standard form keeps the host's and mode's verdict
  +      for (const fixture of standard) {
  +        const command = codexRetry(bkit, fixture, host);
  +        expect(verdictOf(command, host, mode)).toEqual({ host, mode, command, ...expected });
  +      }
  +      // the bare, `--by owner`, relative-path and cli.js forms are refused everywhere
  +      for (const command of OWNER_APPLY_FORMS) {
  +        expect(verdictOf(command, host, mode)).toEqual({
  +          host,
  +          mode,
  +          command,
  +          tier: "deny",
  +          table: "hard",
  +        });
  +      }
       }
     }
  +  const lone = standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A");
  +  // Cursor's managed-run verdict is the hard refusal; its chat verdict stays an ask
  +  expect(classifyShell(lone, "cursor", guardedCtx(repo, "managed"))).toMatchObject({
  +    tier: "deny",
  +    table: "hard",
  +  });
  +  expect(classifyShell(lone, "cursor", guardedCtx(repo, "chat"))).toMatchObject({
  +    tier: "ask",
  +    id: "decisions-apply-owner",
  +  });
     // the managed-run ask on Claude names the owner-apply row
  -  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
  -    classifyShell: Classify;
  -  };
  -  expect(classifyShell(OWNER_APPLY_LITERAL, "claude", guardedCtx(tmp, "managed"))).toMatchObject({
  +  expect(classifyShell(lone, "claude", guardedCtx(repo, "managed"))).toMatchObject({
       tier: "ask",
       id: "decisions-apply-owner",
     });
  +  // the bare literal no longer asks on Claude in a managed run
  +  expect(classifyShell(OWNER_APPLY_LITERAL, "claude", guardedCtx(repo, "managed"))).toMatchObject({
  +    tier: "deny",
  +    table: "hard",
  +  });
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

- Task 9 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the variable form of decisions apply --by=owner gets the same verdict on all five hosts" — taken over from Task 1; recorded `red` after the rewrite

  ```diff
   it(
     "the variable form of decisions apply --by=owner gets the same verdict on all five hosts",
     async () => {
       for (const mode of ["chat", "workflow", "managed"] as GuardContextName[]) {
         const repo = contextRepo(mode);
  +      const bkit = pinBkit(repo);
         for (const [, host] of OWNER_ASK_HOSTS) {
           const literal = await ownerApplyDecision(host, repo, OWNER_APPLY);
  +        // the bare literal is not the standard form: refused on every host
  +        expect({ mode, host, decision: literal }).toEqual({ mode, host, decision: "deny" });
           for (const command of OWNER_APPLY_VARIABLE) {
             const variable = await ownerApplyDecision(host, repo, command);
  +          // the same refusal on all five hosts
             expect({ mode, host, command, decision: variable }).toEqual({
               mode,
               host,
               command,
  -            decision: expectedOwnerApply(host, mode),
  +            decision: "deny",
             });
             expect({ mode, host, command, decision: variable }).toEqual({
               mode,
               host,
               command,
               decision: literal,
             });
           }
  +        // the standard form keeps the host's verdict for this mode
  +        const standard = standardOwnerApply(bkit).replace(`"${bkit}"`, ownerPrograms(bkit)[host]);
  +        expect({
  +          mode,
  +          host,
  +          command: standard,
  +          decision: await ownerApplyDecision(host, repo, standard),
  +        }).toEqual({ mode, host, command: standard, decision: expectedOwnerApply(host, mode) });
         }
  +      // Claude's refusal of the variable form names the retry in the standard form
  +      const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-var-"));
  +      try {
  +        const { raw } = hostCall("claude", repo, state)(OWNER_APPLY_VARIABLE[0] as string);
  +        const reason = String(
  +          (JSON.parse(raw) as { hookSpecificOutput?: { permissionDecisionReason?: string } })
  +            .hookSpecificOutput?.permissionDecisionReason,
  +        );
  +        expect(reason, mode).toContain(standardOwnerApply(bkit));
  +      } finally {
  +        fs.rmSync(state, { recursive: true, force: true });
  +      }
       }
     },
     localLimit(240_000),
   );
  ```

- Task 9 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md" — taken over from Task 3; recorded `red` after the rewrite

  ```diff
   it(
     "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md",
     async () => {
       const record = ownerAskRecord();
       // one row per host, each with a result and a guard verdict
       expect(Object.keys(record).sort()).toEqual(OWNER_ASK_HOSTS.map(([, host]) => host).sort());
       for (const [, host] of OWNER_ASK_HOSTS) {
         expect({ host, result: record[host]?.result }).toEqual({
           host,
           result: expect.any(String),
         });
         expect({ host, verdict: record[host]?.verdict }).toEqual({
           host,
           verdict: expect.any(String),
         });
       }
  -    // Claude Code and Cursor prompt through the guard; Antigravity cannot prompt
  +    // Claude Code prompts through the guard; Cursor and Antigravity keep the refusal
       expect(record.claude?.verdict).toBe("ask");
  -    expect(record.cursor?.verdict).toBe("ask");
  +    // Cursor ran no bkit hook and no prompt in the #1282 field tests, so it refuses (needs #1289)
  +    expect(record.cursor?.result).not.toBe("not run");
  +    expect(record.cursor?.verdict).toBe("refuse");
       expect(record.antigravity?.verdict).toBe("refuse");
       // Codex and OpenCode leave the call to their own row only after they prompted or refused
       for (const host of ["codex", "opencode"] as MatrixHost[]) {
         expect({ host, result: record[host]?.result, verdict: record[host]?.verdict }).toEqual({
           host,
           result: record[host]?.result,
           verdict: verdictForResult(record[host]?.result),
         });
       }
  -    // the guard's real managed-run verdict matches the record on every host
  +    // the guard's real managed-run verdict for the standard form matches the record on every host
       const repo = contextRepo("managed");
  +    const bkit = pinBkit(repo);
       for (const [, host] of OWNER_ASK_HOSTS) {
  -      for (const command of [OWNER_APPLY, OWNER_APPLY_SPACE]) {
  +      for (const command of [
  +        standardOwnerApply(bkit).replace(`"${bkit}"`, ownerPrograms(bkit)[host]),
  +        standardOwnerApply(bkit, "--file=d.md --answer=Q1=A").replace(
  +          `"${bkit}"`,
  +          ownerPrograms(bkit)[host],
  +        ),
  +      ]) {
           expect({ host, command, decision: await ownerApplyDecision(host, repo, command) }).toEqual({
             host,
             command,
             decision: OWNER_ASK_DECISION[String(record[host]?.verdict)],
           });
         }
  +      // the bare and `--by owner` forms are not the standard form: refused on every host
  +      for (const command of [OWNER_APPLY, OWNER_APPLY_SPACE]) {
  +        expect({ host, command, decision: await ownerApplyDecision(host, repo, command) }).toEqual({
  +          host,
  +          command,
  +          decision: "deny",
  +        });
  +      }
       }
  +    const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-codex-standard-"));
  +    try {
  +      const result = hostCall(
  +        "codex",
  +        repo,
  +        state,
  +      )("npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A");
  +      expect(result.decision).toBe("deny");
  +      expect(result.raw).toContain("NEVER apply a decision as the owner from a bkit-manage run");
  +      expect(result.raw).not.toContain("not in the standard form");
  +    } finally {
  +      fs.rmSync(state, { recursive: true, force: true });
  +    }
     },
     localLimit(240_000),
   );
  ```

- Task 10 `.bkit/core/engine/install/shell-permissions.test.ts` "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs" — taken over from Task 8; recorded `red` after the rewrite

  ```diff
   it("the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs", async () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
  -  expect([...rowsOf(claude.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
     const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
       permissions: { ask?: string[] };
     };
  -  expect([...rowsOf(rendered.permissions.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
  +  for (const rows of [rowsOf(claude.ask), rowsOf(rendered.permissions.ask)]) {
  +    expect(rows.length).toBeGreaterThan(0);
  +    expect(new Set(rows).size).toBe(rows.length);
  +    for (const row of BARE_OWNER_ASK_ROWS) expect(rows, row).not.toContain(row);
  +    for (const row of rows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
  +  }
  +  expect([...rowsOf(rendered.permissions.ask)].sort()).toEqual([...rowsOf(claude.ask)].sort());
   
     const opencodeBash = perms.buildOpencodeShellPermissions();
     expect(Object.keys(opencodeBash)).not.toContain("curl *");
     expect(Object.keys(opencodeBash)).not.toContain("wget *");
     const effects = Object.entries(opencodeBash);
     const askGlobs = effects.filter(([, effect]) => effect === "ask").map(([glob]) => glob);
     expect(askGlobs.length).toBeGreaterThan(0);
     for (const glob of askGlobs) {
  -    expect(glob, `OpenCode ask glob ${glob}`).toMatch(/decisions apply .*--by[= ]owner/);
  +    expect(glob, `OpenCode ask glob ${glob}`).toMatch(ANCHORED_OWNER_ASK_GLOB);
  +    expect(glob, `OpenCode ask glob ${glob}`).toMatch(STANDARD_OWNER_ASK_GLOB);
  +    expect(glob.startsWith("*"), `OpenCode ask glob ${glob} starts with a bare *`).toBe(false);
     }
     expect(
       effects.filter(([, effect]) => effect !== "ask").every(([, effect]) => effect === "deny"),
     ).toBe(true);
     // OpenCode takes the last matching glob, so every ask glob comes before the first deny glob
     const effectOrder = Object.values(opencodeBash);
     const lastAsk = effectOrder.lastIndexOf("ask");
     const firstDeny = effectOrder.indexOf("deny");
     expect(firstDeny).toBeGreaterThanOrEqual(0);
     expect(lastAsk).toBeLessThan(firstDeny);
  -  expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("ask");
  +  // only the standard form asks; the bare form is left to the guard, which refuses it
  +  expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("allow");
  +  expect(
  +    evaluateOpencodeBash(opencodeBash, '"/repo/node_modules/.bin/bkit" decisions apply --by=owner'),
  +  ).toBe("ask");
     expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
  -  // bkit's own Claude ask rows keep the shape `bkit check` leaves out of the repo's ask rules
  +  expect(
  +    evaluateOpencodeBash(
  +      opencodeBash,
  +      'sudo "/repo/node_modules/.bin/bkit" decisions apply --by=owner',
  +    ),
  +  ).toBe("deny");
  +  // bkit's own Claude ask rows name only the standard form, never a bare `*`
     for (const row of rowsOf(claude.ask)) {
  -    expect(row, `own ask row ${row}`).toMatch(
  -      /^Bash\(\*decisions apply (?:\* )?--by[= ]owner(?: \*)?\)$/,
  -    );
  +    expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
  +    expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
     }
     expect(perms.verifyShellPermissionParity()).toEqual([]);
   });
  ```

- Task 10 `.bkit/core/engine/install/shell-permissions.test.ts` "writes the decisions apply --by=owner ask row for every CLI form" — taken over from Task 2; recorded `red` after the rewrite

  ```diff
   it("writes the decisions apply --by=owner ask row for every CLI form", async () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
  -  expect([...rowsOf(claude.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
  +  const ownRows = rowsOf(claude.ask);
  +  expect(ownRows.length).toBeGreaterThan(0);
  +  for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).not.toContain(row);
  +  for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
  +  // only the standard form, with and without `cd * && `, asks; the bare, `--by owner`,
  +  // path, `cli.js` and `"$B"` forms are left to the guard, which refuses them
     for (const cmd of OWNER_APPLY_COMMANDS) {
  -    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
  +    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
     }
  +  expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
     for (const cmd of NON_OWNER_APPLY_COMMANDS) {
       expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
     }
   
     // the rendered settings carry the rows in permissions.ask and keep a non-bkit ask entry
     const raw = JSON.stringify({
       permissions: { allow: [], deny: [], ask: ["WebFetch(domain:example.com)"] },
     });
     const rendered = JSON.parse(perms.renderClaudeSettingsJson(raw)) as {
       permissions: { deny: string[]; ask?: string[] };
     };
     const askRows = rowsOf(rendered.permissions.ask);
     expect(askRows).toContain("WebFetch(domain:example.com)");
  -  for (const row of OWNER_ASK_ROWS) expect(askRows, row).toContain(row);
  -  expect(askRows.filter((row) => row === OWNER_ASK_ROWS[0])).toHaveLength(1);
  -  for (const cmd of OWNER_APPLY_COMMANDS) {
  -    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
  -  }
  +  for (const row of ownRows) expect(askRows, row).toContain(row);
  +  expect(askRows.filter((row) => row === ownRows[0])).toHaveLength(1);
  +  expectOnlyStandardAsks("rendered", (cmd) => evaluateClaudeBash(rendered.permissions, cmd));
     // rendering twice does not duplicate a row
     const again = JSON.parse(perms.renderClaudeSettingsJson(JSON.stringify(rendered))) as {
       permissions: { ask?: string[] };
     };
     expect(rowsOf(again.permissions.ask)).toEqual(askRows);
   });
  ```

- Task 10 `.bkit/core/engine/install/shell-permissions.test.ts` "generated host patterns match classifyShell on every host and fail on table drift" — taken over from Task 2; recorded `red` after the rewrite

  ```diff
     it("shell-permissions › generated host patterns match classifyShell on every host and fail on table drift", async () => {
       const perms = await loadShellPerms();
       const claude = perms.buildClaudeShellPermissions();
       expect(claude.deny.length).toBeGreaterThan(0);
  -    expect([...rowsOf(claude.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
  +    const ownRows = rowsOf(claude.ask);
  +    for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).not.toContain(row);
  +    for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
  +    for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
  +    expect(ownRows.length).toBeGreaterThan(0);
  +    expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
   
       const renderedClaude = JSON.parse(perms.renderClaudeSettingsJson()) as {
         permissions: { deny: string[]; ask?: string[] };
       };
       expect(bashEntries(renderedClaude.permissions.deny)).toEqual(bashEntries(claude.deny));
       expect(rowsOf(renderedClaude.permissions.ask)).toEqual(rowsOf(claude.ask));
   
       const opencodeBash = perms.buildOpencodeShellPermissions();
       const bashKeys = Object.keys(opencodeBash);
       expect(opencodeBash["git push *--force*"]).toBe("deny");
       expect(opencodeBash["git push --force-with-lease*"]).toBe("deny");
       expect(opencodeBash["git push --force-if-includes*"]).toBe("deny");
       expect(bashKeys.indexOf("git push *--force*")).toBeGreaterThanOrEqual(0);
  +    expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
   
       expect(perms.verifyShellPermissionParity()).toEqual([]);
   
       // One broken entry per host: a rule that denies `git status`, which the hook allows.
       const broken: Record<ParityHost, string> = {
         claude: "Bash(git status *)",
         opencode: "git status *",
         codex: 'prefix_rule(pattern = ["git", "status"], decision = "forbidden")',
         cursor: "Shell(git status)",
       };
       for (const host of ["claude", "opencode", "codex", "cursor"] as const) {
         const findings = perms.verifyShellPermissionParity({ extra: { [host]: [broken[host]] } });
         expect(findings.length, `${host}: a broken entry yields a finding`).toBeGreaterThan(0);
         expect(
           findings.filter((line) => !line.toLowerCase().includes(host)),
           `${host}: every finding names its host`,
         ).toEqual([]);
       }
     });
  ```

- Task 10 `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory" — taken over from Task 7; recorded `red` after the rewrite

  ```diff
     it("bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory", () => {
  +    // the rows bkit install generates today: the standard form only (a quoted absolute path to bkit)
  +    const generatedAsk = buildClaudeShellPermissions().ask;
  +    expect(generatedAsk).toContain('Bash("/*/bkit" decisions apply --by=owner)');
  +    expect(generatedAsk).toContain('Bash("/*/bkit" decisions apply --by=owner *)');
       fs.mkdirSync(path.join(tmpDir, ".cursor"), { recursive: true });
       fs.writeFileSync(
         path.join(tmpDir, ".cursor", "cli.json"),
         JSON.stringify({
           permissions: {
             deny: ["Shell(sudo)"],
  -          ask: [
  -            "Bash(*decisions apply --by=owner)",
  -            "Bash(*decisions apply --by=owner *)",
  -            "Bash(*decisions apply * --by=owner)",
  -            "Bash(*decisions apply * --by=owner *)",
  -            "Bash(*decisions apply --by owner)",
  -            "Bash(*decisions apply --by owner *)",
  -            "Bash(*decisions apply * --by owner)",
  -            "Bash(*decisions apply * --by owner *)",
  -          ],
  +          ask: generatedAsk,
           },
         }),
       );
   
       const findings = detectHostPermissionAsks(tmpDir);
   
       expect(findings.map((f) => f.id)).not.toContain("host-local-ask-cursor-cli-json");
       expect(findings).toEqual([]);
     });
  ```

- Task 10 `.bkit/core/engine/checks/before/files.integration.test.ts` "detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json" — taken over from Task 2; recorded `red` after the rewrite

  ```diff
     it("detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json", () => {
       const relPath = ".claude/settings.json";
       const rendered = JSON.parse(
         renderClaudeSettingsJson(fs.readFileSync(findTemplateSource(relPath)!, "utf-8")),
       ) as { permissions: { ask?: string[] } & Record<string, unknown> } & Record<string, unknown>;
       const askRows = [rendered.permissions.ask]
         .flat()
         .filter((row): row is string => typeof row === "string");
       const ownerRows = askRows.filter((row) => row.includes("decisions apply"));
  -    expect(ownerRows).toEqual(
  -      expect.arrayContaining([
  -        "Bash(*decisions apply --by=owner)",
  -        "Bash(*decisions apply * --by owner *)",
  -      ]),
  -    );
  +    expect(ownerRows.length).toBeGreaterThan(0);
  +    // the rows name only the standard form: a double-quoted absolute `/bkit` path with
  +    // `--by=owner` first, with or without `cd * && `; the bare rows are gone
  +    expect(ownerRows).not.toContain("Bash(bkit decisions apply --by=owner)");
  +    expect(ownerRows).not.toContain("Bash(bkit decisions apply * --by owner *)");
  +    for (const row of ownerRows) {
  +      expect(row, row).toMatch(
  +        /^Bash\((?:cd \* && )?"\/[^"]*\/bkit" decisions apply --by=owner(?: \*)?\)$/,
  +      );
  +    }
  +    // the rows start with a bkit program form, never a bare `*`
  +    for (const row of ownerRows) expect(row.startsWith("Bash(*"), row).toBe(false);
       fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
       const writeConsumer = (ask: string[] | undefined) =>
         fs.writeFileSync(
           path.join(tmpDir, relPath),
           JSON.stringify({ ...rendered, permissions: { ...rendered.permissions, ask } }, null, 2),
           "utf-8",
         );
   
       // the full render, and the render plus a consumer's own ask row, carry no drift
       writeConsumer(askRows);
       expect(detectTier2JsonDrift(tmpDir, relPath)).toBeNull();
       writeConsumer([...askRows, "WebFetch(domain:example.com)"]);
       expect(detectTier2JsonDrift(tmpDir, relPath)).toBeNull();
   
  -    // one --by=owner ask row dropped
  +    // one standard-form --by=owner ask row dropped
       writeConsumer(askRows.filter((row) => row !== ownerRows[0]));
       const oneMissing = detectTier2JsonDrift(tmpDir, relPath);
       expect(oneMissing?.id).toBe("tier2-json-drift");
       expect(oneMissing?.severity).toBe("advisory");
       expect(oneMissing?.detect).toContain("permissions.ask");
   
  +    // a settings file holding only the old bare rows misses every standard-form row
  +    writeConsumer([
  +      "Bash(bkit decisions apply --by=owner)",
  +      "Bash(bkit decisions apply * --by owner *)",
  +    ]);
  +    const oldRowsOnly = detectTier2JsonDrift(tmpDir, relPath);
  +    expect(oldRowsOnly?.id).toBe("tier2-json-drift");
  +    expect(oldRowsOnly?.detect).toContain("permissions.ask");
  +
       // the whole ask list gone
       writeConsumer(undefined);
       const allMissing = detectTier2JsonDrift(tmpDir, relPath);
       expect(allMissing?.id).toBe("tier2-json-drift");
       expect(allMissing?.detect).toContain("permissions.ask");
     });
  ```

- Task 15 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" — taken over from Task 9; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity", () => {
     const hostRule = ownerAskHostRuleHosts();
     // Antigravity cannot prompt, so no verification lifts its refusal.
     expect(hostRule.has("antigravity")).toBe(false);
     // Cursor has no passing verification run, so its managed-run refusal stays
     expect(hostRule.has("cursor")).toBe(false);
  +  const repo = ownerAnswerRepo();
  +  const bkit = resolveBkitBinary(repo);
  +  const standard = [
  +    standardOwnerAnswer(bkit),
  +    standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
  +    `cd "${repo}" && ${standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A")}`,
  +  ];
  +  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
  +    classifyShell: Classify;
  +  };
  +  const verdictOf = (command: string, host: string, mode: GuardMode) =>
  +    ownerVerdictRow(classifyShell, repo, command, host, mode);
     for (const host of ALL_HOSTS) {
       for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
         const expected = expectedOwnerApply(host, mode, hostRule);
  -      expect(productionTiers(OWNER_APPLY_FORMS, host, mode), `${host} in ${mode}`).toEqual(
  -        OWNER_APPLY_FORMS.map((command) => ({ command, ...expected })),
  -      );
  +      // the standard form keeps the host's and mode's verdict
  +      for (const fixture of standard) {
  +        const command = codexRetry(bkit, fixture, host);
  +        expect(verdictOf(command, host, mode)).toEqual({ host, mode, command, ...expected });
  +      }
  +      // the bare, `--by owner`, relative-path and cli.js forms are refused everywhere
  +      for (const command of OWNER_APPLY_FORMS) {
  +        expect(verdictOf(command, host, mode)).toEqual({
  +          host,
  +          mode,
  +          command,
  +          tier: "deny",
  +          table: "hard",
  +        });
  +      }
       }
     }
  +  const lone = standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A");
     // Cursor's managed-run verdict is the hard refusal; its chat verdict stays an ask
  -  expect(classifyShell(OWNER_APPLY_LITERAL, "cursor", guardedCtx(tmp, "managed"))).toMatchObject({
  +  expect(classifyShell(lone, "cursor", guardedCtx(repo, "managed"))).toMatchObject({
       tier: "deny",
       table: "hard",
     });
  -  expect(classifyShell(OWNER_APPLY_LITERAL, "cursor", guardedCtx(tmp, "chat"))).toMatchObject({
  +  expect(classifyShell(lone, "cursor", guardedCtx(repo, "chat"))).toMatchObject({
       tier: "ask",
       id: "decisions-apply-owner",
     });
     // the managed-run ask on Claude names the owner-apply row
  -  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
  -    classifyShell: Classify;
  -  };
  -  expect(classifyShell(OWNER_APPLY_LITERAL, "claude", guardedCtx(tmp, "managed"))).toMatchObject({
  +  expect(classifyShell(lone, "claude", guardedCtx(repo, "managed"))).toMatchObject({
       tier: "ask",
       id: "decisions-apply-owner",
     });
  +  // the bare literal no longer asks on Claude in a managed run
  +  expect(classifyShell(OWNER_APPLY_LITERAL, "claude", guardedCtx(repo, "managed"))).toMatchObject({
  +    tier: "deny",
  +    table: "hard",
  +  });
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
  -      const { decision, raw } = hostCall(host, contextRepo(mode), state)(OWNER_APPLY);
  +      const repo = contextRepo(mode);
  +      const call = hostCall(host, repo, state);
  +      // the bare form is not the standard form, so it gets no owner-answer ask
  +      expect({ host, mode, decision: call(OWNER_APPLY).decision }).toEqual({
  +        host,
  +        mode,
  +        decision: "deny",
  +      });
  +      const { decision, raw } = call(standardOwnerApply(pinBkit(repo)));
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

- Task 14 `.bkit/core/engine/install/shell-permissions.test.ts` "writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner", async () => {
     const perms = await loadShellPerms();
     const text = perms.buildCodexRules();
     const prompts = codexPromptRules(text);
     expect(prompts.length).toBeGreaterThan(0);
     const patterns = prompts.map((rule) => rule.pattern);
  -  expect(patterns).toContainEqual(["bkit", "decisions", "apply", "--by=owner"]);
  -  expect(patterns).toContainEqual(["bkit", "decisions", "apply", "--by", "owner"]);
  +  expect(patterns).toContainEqual(["npx", "bkit", "decisions", "apply", "--by=owner"]);
  +  expect(patterns).toContainEqual(["npx", "bkit", "decisions", "apply", "--by", "owner"]);
     for (const rule of prompts) {
       const label = JSON.stringify(rule.pattern);
       expect(rule.justification, label).toEqual(expect.stringMatching(/\S/));
       expect(examplesOf(rule, "match").length, `${label}: match examples`).toBeGreaterThan(0);
       expect(examplesOf(rule, "not_match").length, `${label}: not_match examples`).toBeGreaterThan(0);
       for (const cmd of examplesOf(rule, "match")) {
         expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} match: ${cmd}`).toBe("ask");
       }
       for (const cmd of examplesOf(rule, "not_match")) {
         expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} not_match: ${cmd}`).toBe(
           "allow",
         );
       }
     }
     // flag-first: a prefix rule matches from the first word
     for (const cmd of [
  -    "bkit decisions apply --by=owner",
  -    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  -    "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
  +    "npx bkit decisions apply --by=owner",
  +    "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  +    "npx bkit decisions apply --by owner --file=d.md --answer=Q1=A",
     ]) {
       expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("ask");
     }
     for (const cmd of NON_OWNER_APPLY_COMMANDS) {
       expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("allow");
     }
     // a forbidden rule still denies
     expect(perms.evaluateCodexShellVerdict(text, "git push --force origin HEAD")).toBe("deny");
   
     const opencodeBash = perms.buildOpencodeShellPermissions();
  +  // only the standard form asks; the bare, relative-path, `cli.js` and `"$B"` forms are left
  +  // to the guard hook, which refuses them
     for (const cmd of OWNER_APPLY_COMMANDS) {
  -    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
  +    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
     }
  +  expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
     for (const cmd of NON_OWNER_APPLY_COMMANDS) {
       expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
     }
     expect(evaluateOpencodeBash(opencodeBash, "git push --force origin dev")).toBe("deny");
  +
  +  // a command that only quotes the owner-answer phrase gets no prompt rule and no ask glob
  +  for (const cmd of QUOTE_ONLY_COMMANDS) {
  +    expect(perms.evaluateCodexShellVerdict(text, cmd), `codex quote-only: ${cmd}`).toBe("allow");
  +    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode quote-only: ${cmd}`).toBe("allow");
  +  }
  +  // the parity check holds the generated OpenCode ask globs to that: they report nothing, and a
  +  // leading-`*` ask glob that also asks for a quote-only command is reported for OpenCode
  +  expect(perms.verifyShellPermissionParity()).toEqual([]);
  +  const findings = perms.verifyShellPermissionParity({
  +    extraAsk: { opencode: ["*decisions apply --by=owner *"] },
  +  });
  +  expect(findings.length).toBeGreaterThan(0);
  +  expect(findings.every((line) => line.startsWith("opencode"))).toBe(true);
  +  expect(findings.join("\n")).toMatch(/opencode ask: .*(echo|git commit|gh issue comment|printf)/);
   });
  ```

- Task 20 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" — taken over from Task 15; recorded `red` after the rewrite

  ```diff
   it("decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity", () => {
     const hostRule = ownerAskHostRuleHosts();
     // Antigravity cannot prompt, so no verification lifts its refusal.
     expect(hostRule.has("antigravity")).toBe(false);
     // Cursor has no passing verification run, so its managed-run refusal stays
     expect(hostRule.has("cursor")).toBe(false);
  +  const repo = ownerAnswerRepo();
  +  const bkit = resolveBkitBinary(repo);
  +  const standard = [
  +    standardOwnerAnswer(bkit),
  +    standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
  +    `cd "${repo}" && ${standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A")}`,
  +  ];
  +  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
  +    classifyShell: Classify;
  +  };
  +  const verdictOf = (command: string, host: string, mode: GuardMode) =>
  +    ownerVerdictRow(classifyShell, repo, command, host, mode);
     for (const host of ALL_HOSTS) {
       for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
         const expected = expectedOwnerApply(host, mode, hostRule);
  -      expect(productionTiers(OWNER_APPLY_FORMS, host, mode), `${host} in ${mode}`).toEqual(
  -        OWNER_APPLY_FORMS.map((command) => ({ command, ...expected })),
  -      );
  +      // the standard form keeps the host's and mode's verdict
  +      for (const fixture of standard) {
  +        const command = codexRetry(bkit, fixture, host);
  +        expect(verdictOf(command, host, mode)).toEqual({ host, mode, command, ...expected });
  +      }
  +      // the bare, `--by owner`, relative-path and cli.js forms are refused everywhere
  +      for (const command of OWNER_APPLY_FORMS) {
  +        expect(verdictOf(command, host, mode)).toEqual({
  +          host,
  +          mode,
  +          command,
  +          tier: "deny",
  +          table: "hard",
  +        });
  +      }
       }
     }
  -  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
  -    classifyShell: Classify;
  -  };
  +  const lone = standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A");
     // Cursor's managed-run verdict is the hard refusal; its chat verdict stays an ask
  -  expect(classifyShell(OWNER_APPLY_LITERAL, "cursor", guardedCtx(tmp, "managed"))).toMatchObject({
  +  expect(classifyShell(lone, "cursor", guardedCtx(repo, "managed"))).toMatchObject({
       tier: "deny",
       table: "hard",
     });
  -  expect(classifyShell(OWNER_APPLY_LITERAL, "cursor", guardedCtx(tmp, "chat"))).toMatchObject({
  +  expect(classifyShell(lone, "cursor", guardedCtx(repo, "chat"))).toMatchObject({
       tier: "ask",
       id: "decisions-apply-owner",
     });
     // the managed-run ask on Claude names the owner-apply row
  -  expect(classifyShell(OWNER_APPLY_LITERAL, "claude", guardedCtx(tmp, "managed"))).toMatchObject({
  +  expect(classifyShell(lone, "claude", guardedCtx(repo, "managed"))).toMatchObject({
       tier: "ask",
       id: "decisions-apply-owner",
     });
  +  // the bare literal no longer asks on Claude in a managed run
  +  expect(classifyShell(OWNER_APPLY_LITERAL, "claude", guardedCtx(repo, "managed"))).toMatchObject({
  +    tier: "deny",
  +    table: "hard",
  +  });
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

- Task 20 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` ""$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner" — taken over from Task 1; recorded `red` after the rewrite

  ```diff
   it('"$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner', () => {
  -  const hostRule = ownerAskHostRuleHosts();
  +  const repo = ownerAnswerRepo();
  +  const bkit = resolveBkitBinary(repo);
  +  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
  +    classifyShell: Classify;
  +  };
  +  // each variable form's retry: the resolved bkit path, --by=owner first, then its other flags
  +  const retries: Record<string, string> = {
  +    [OWNER_APPLY_VARIABLE_FORMS[0] as string]: standardOwnerAnswer(bkit),
  +    [OWNER_APPLY_VARIABLE_FORMS[1] as string]: standardOwnerAnswer(
  +      bkit,
  +      "--file=d.md --answer=Q1=A",
  +    ),
  +    [OWNER_APPLY_VARIABLE_FORMS[2] as string]: standardOwnerAnswer(
  +      bkit,
  +      "--file=d.md --answer=Q1=A",
  +    ),
  +  };
     for (const host of ALL_HOSTS) {
       for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
  -      const expected = expectedOwnerApply(host, mode, hostRule);
  -      const [want] = productionTiers([OWNER_APPLY_LITERAL], host, mode);
  -      for (const row of productionTiers(OWNER_APPLY_VARIABLE_FORMS, host, mode)) {
  -        expect({ host, mode, command: row.command, tier: row.tier, table: row.table }).toEqual({
  -          host,
  -          mode,
  -          command: row.command,
  -          ...expected,
  -        });
  -        expect({ host, mode, command: row.command, tier: row.tier, table: row.table }).toEqual({
  +      const want = classifyShell(OWNER_APPLY_LITERAL, host, guardedCtx(repo, mode));
  +      // the literal bare form is not the standard form, so it is refused
  +      expect({ host, mode, tier: want?.tier, table: want?.table }).toEqual({
  +        host,
  +        mode,
  +        tier: "deny",
  +        table: "hard",
  +      });
  +      for (const command of OWNER_APPLY_VARIABLE_FORMS) {
  +        const verdict = classifyShell(command, host, guardedCtx(repo, mode));
  +        // the same verdict as the literal bare form: a hard refusal
  +        expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
             host,
             mode,
  -          command: row.command,
  +          command,
             tier: want?.tier,
             table: want?.table,
           });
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

- Task 20 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own" — taken over from Task 12; recorded `red` after the rewrite

  ```diff
   it("an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own", () => {
     const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
       classifyShell: Classify;
     };
  +  const repo = ownerAnswerRepo();
  +  const standardCall = standardOwnerAnswer(resolveBkitBinary(repo), "--file=d.md --answer=Q1=A");
     for (const host of ALL_HOSTS) {
       for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
         for (const partner of OWNER_CHAIN_PARTNERS) {
  -        for (const command of chainedWithOwnerAnswer(partner)) {
  -          const verdict = classifyShell(command, host, guardedCtx(tmp, mode));
  +        // the bare form and the standard form both keep the chained-command refusal
  +        const chained = [
  +          ...chainedWithOwnerAnswer(partner),
  +          ...chainedWithOwnerAnswer(partner, standardCall),
  +        ];
  +        for (const command of chained) {
  +          const verdict = classifyShell(command, host, guardedCtx(repo, mode));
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
  -  // a lone owner answer keeps its verdict on each host
  +  // a lone owner answer in the standard form keeps its verdict on each host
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
  -      (mode) => classifyShell(OWNER_ANSWER_CALL, host, guardedCtx(tmp, mode))?.tier,
  +      (mode) =>
  +        classifyShell(
  +          codexRetry(resolveBkitBinary(repo), standardCall, host),
  +          host,
  +          guardedCtx(repo, mode),
  +        )?.tier,
       );
       expect({ host, tiers }).toEqual({ host, tiers: lone[host] });
     }
  +  // a lone bare owner answer is not the standard form, so it is refused on every host and mode
  +  for (const host of ALL_HOSTS) {
  +    const tiers = (["chat", "workflow", "managed"] as GuardMode[]).map(
  +      (mode) => classifyShell(OWNER_ANSWER_CALL, host, guardedCtx(repo, mode))?.tier,
  +    );
  +    expect({ host, tiers }).toEqual({ host, tiers: ["deny", "deny", "deny"] });
  +  }
   });
  ```

- Task 20 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the variable form of decisions apply --by=owner gets the same verdict on all five hosts" — taken over from Task 9; recorded `red` after the rewrite

  ```diff
   it(
     "the variable form of decisions apply --by=owner gets the same verdict on all five hosts",
     async () => {
       for (const mode of ["chat", "workflow", "managed"] as GuardContextName[]) {
         const repo = contextRepo(mode);
  +      const bkit = pinBkit(repo);
         for (const [, host] of OWNER_ASK_HOSTS) {
           const literal = await ownerApplyDecision(host, repo, OWNER_APPLY);
  +        // the bare literal is not the standard form: refused on every host
  +        expect({ mode, host, decision: literal }).toEqual({ mode, host, decision: "deny" });
           for (const command of OWNER_APPLY_VARIABLE) {
             const variable = await ownerApplyDecision(host, repo, command);
  +          // the same refusal on all five hosts
             expect({ mode, host, command, decision: variable }).toEqual({
               mode,
               host,
               command,
  -            decision: expectedOwnerApply(host, mode),
  +            decision: "deny",
             });
             expect({ mode, host, command, decision: variable }).toEqual({
               mode,
               host,
               command,
               decision: literal,
             });
           }
  +        // the standard form keeps the host's verdict for this mode
  +        const standard = standardOwnerApply(bkit).replace(`"${bkit}"`, ownerPrograms(bkit)[host]);
  +        expect({
  +          mode,
  +          host,
  +          command: standard,
  +          decision: await ownerApplyDecision(host, repo, standard),
  +        }).toEqual({ mode, host, command: standard, decision: expectedOwnerApply(host, mode) });
         }
  +      // Claude's refusal of the variable form names the retry in the standard form
  +      const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-var-"));
  +      try {
  +        const { raw } = hostCall("claude", repo, state)(OWNER_APPLY_VARIABLE[0] as string);
  +        const reason = String(
  +          (JSON.parse(raw) as { hookSpecificOutput?: { permissionDecisionReason?: string } })
  +            .hookSpecificOutput?.permissionDecisionReason,
  +        );
  +        expect(reason, mode).toContain(standardOwnerApply(bkit));
  +      } finally {
  +        fs.rmSync(state, { recursive: true, force: true });
  +      }
       }
     },
     localLimit(240_000),
   );
  ```

- Task 20 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md" — taken over from Task 9; recorded `red` after the rewrite

  ```diff
   it(
     "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md",
     async () => {
       const record = ownerAskRecord();
       // one row per host, each with a result and a guard verdict
       expect(Object.keys(record).sort()).toEqual(OWNER_ASK_HOSTS.map(([, host]) => host).sort());
       for (const [, host] of OWNER_ASK_HOSTS) {
         expect({ host, result: record[host]?.result }).toEqual({
           host,
           result: expect.any(String),
         });
         expect({ host, verdict: record[host]?.verdict }).toEqual({
           host,
           verdict: expect.any(String),
         });
       }
       // Claude Code prompts through the guard; Cursor and Antigravity keep the refusal
       expect(record.claude?.verdict).toBe("ask");
       // Cursor ran no bkit hook and no prompt in the #1282 field tests, so it refuses (needs #1289)
       expect(record.cursor?.result).not.toBe("not run");
       expect(record.cursor?.verdict).toBe("refuse");
       expect(record.antigravity?.verdict).toBe("refuse");
       // Codex and OpenCode leave the call to their own row only after they prompted or refused
       for (const host of ["codex", "opencode"] as MatrixHost[]) {
         expect({ host, result: record[host]?.result, verdict: record[host]?.verdict }).toEqual({
           host,
           result: record[host]?.result,
           verdict: verdictForResult(record[host]?.result),
         });
       }
  -    // the guard's real managed-run verdict matches the record on every host
  +    // the guard's real managed-run verdict for the standard form matches the record on every host
       const repo = contextRepo("managed");
  +    const bkit = pinBkit(repo);
       for (const [, host] of OWNER_ASK_HOSTS) {
  -      for (const command of [OWNER_APPLY, OWNER_APPLY_SPACE]) {
  +      for (const command of [
  +        standardOwnerApply(bkit).replace(`"${bkit}"`, ownerPrograms(bkit)[host]),
  +        standardOwnerApply(bkit, "--file=d.md --answer=Q1=A").replace(
  +          `"${bkit}"`,
  +          ownerPrograms(bkit)[host],
  +        ),
  +      ]) {
           expect({ host, command, decision: await ownerApplyDecision(host, repo, command) }).toEqual({
             host,
             command,
             decision: OWNER_ASK_DECISION[String(record[host]?.verdict)],
           });
         }
  +      // the bare and `--by owner` forms are not the standard form: refused on every host
  +      for (const command of [OWNER_APPLY, OWNER_APPLY_SPACE]) {
  +        expect({ host, command, decision: await ownerApplyDecision(host, repo, command) }).toEqual({
  +          host,
  +          command,
  +          decision: "deny",
  +        });
  +      }
       }
  +    const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-codex-standard-"));
  +    try {
  +      const result = hostCall(
  +        "codex",
  +        repo,
  +        state,
  +      )("npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A");
  +      expect(result.decision).toBe("deny");
  +      expect(result.raw).toContain("NEVER apply a decision as the owner from a bkit-manage run");
  +      expect(result.raw).not.toContain("not in the standard form");
  +    } finally {
  +      fs.rmSync(state, { recursive: true, force: true });
  +    }
     },
     localLimit(240_000),
   );
  ```

- Task 20 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the owner-answer ask reason names an owner answer, not a production command" — taken over from Task 16; recorded `red` after the rewrite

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
  -      const { decision, raw } = hostCall(host, contextRepo(mode), state)(OWNER_APPLY);
  +      const repo = contextRepo(mode);
  +      const call = hostCall(host, repo, state);
  +      // the bare form is not the standard form, so it gets no owner-answer ask
  +      expect({ host, mode, decision: call(OWNER_APPLY).decision }).toEqual({
  +        host,
  +        mode,
  +        decision: "deny",
  +      });
  +      const { decision, raw } = call(standardOwnerApply(pinBkit(repo)));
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

- Task 20 `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "decisions apply --by=owner asks in a managed run on Claude" — taken over from Task 1; recorded `red` after the rewrite

  ```diff
   it("decisions apply --by=owner asks in a managed run on Claude", () => {
  -  const command = "bkit decisions apply --by=owner";
  +  // the main checkout's pinned bkit: the path the standard form names, from the worktree too
  +  const pinned = path.join(repo, "node_modules", ".bin", "bkit");
  +  fs.mkdirSync(path.dirname(pinned), { recursive: true });
  +  fs.writeFileSync(pinned, "#!/bin/sh\nexit 0\n");
  +  fs.chmodSync(pinned, 0o755);
  +  const bkit = resolveBkitBinary(repo);
  +  expect(bkit).toBe(pinned);
  +  const command = `"${bkit}" decisions apply --by=owner`;
  +  const retry = `"${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`;
     expect(verdictAt(worktree, command)?.tier).not.toBe("deny");
     writeActiveMarker();
     const { guardContext } = loadParts();
     expect(guardContext(ctxFor(worktree)).mode).toBe("managed");
     const managed = verdictAt(worktree, command);
     expect(managed).toMatchObject({ tier: "ask", id: "decisions-apply-owner" });
     // an ask carries no hard-deny table and no "NEVER apply a decision as the owner" fix
     expect(managed).not.toHaveProperty("table");
     expect(managed).not.toHaveProperty("fix");
  -  // the same call through a shell variable gets the same managed-run verdict
  -  expect(verdictAt(worktree, '"$B" decisions apply --by=owner')).toMatchObject({
  -    tier: "ask",
  -    id: "decisions-apply-owner",
  -  });
  +  expect(verdictAt(worktree, retry)).toMatchObject({ tier: "ask", id: "decisions-apply-owner" });
  +  // the bare form and the shell-variable form are refused, with the standard form as the retry
  +  for (const other of [
  +    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  +    '"$B" decisions apply --by=owner --file=d.md --answer=Q1=A',
  +  ]) {
  +    const refused = verdictAt(worktree, other);
  +    expect({ other, tier: refused?.tier, table: refused?.table }).toEqual({
  +      other,
  +      tier: "deny",
  +      table: "hard",
  +    });
  +    expect(refused?.fix, other).toContain(retry);
  +  }
   });
  ```

- Task 21 `.bkit/core/engine/install/shell-permissions.test.ts` "generated host patterns match classifyShell on every host and fail on table drift" — taken over from Task 10; recorded `red` after the rewrite

  ```diff
     it("shell-permissions › generated host patterns match classifyShell on every host and fail on table drift", async () => {
       const perms = await loadShellPerms();
       const claude = perms.buildClaudeShellPermissions();
       expect(claude.deny.length).toBeGreaterThan(0);
       const ownRows = rowsOf(claude.ask);
  -    for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).toContain(row);
  +    for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).not.toContain(row);
       for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
  +    for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
  +    expect(ownRows.length).toBeGreaterThan(0);
  +    expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
   
       const renderedClaude = JSON.parse(perms.renderClaudeSettingsJson()) as {
         permissions: { deny: string[]; ask?: string[] };
       };
       expect(bashEntries(renderedClaude.permissions.deny)).toEqual(bashEntries(claude.deny));
       expect(rowsOf(renderedClaude.permissions.ask)).toEqual(rowsOf(claude.ask));
   
       const opencodeBash = perms.buildOpencodeShellPermissions();
       const bashKeys = Object.keys(opencodeBash);
       expect(opencodeBash["git push *--force*"]).toBe("deny");
       expect(opencodeBash["git push --force-with-lease*"]).toBe("deny");
       expect(opencodeBash["git push --force-if-includes*"]).toBe("deny");
       expect(bashKeys.indexOf("git push *--force*")).toBeGreaterThanOrEqual(0);
  +    expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
   
       expect(perms.verifyShellPermissionParity()).toEqual([]);
   
       // One broken entry per host: a rule that denies `git status`, which the hook allows.
       const broken: Record<ParityHost, string> = {
         claude: "Bash(git status *)",
         opencode: "git status *",
         codex: 'prefix_rule(pattern = ["git", "status"], decision = "forbidden")',
         cursor: "Shell(git status)",
       };
       for (const host of ["claude", "opencode", "codex", "cursor"] as const) {
         const findings = perms.verifyShellPermissionParity({ extra: { [host]: [broken[host]] } });
         expect(findings.length, `${host}: a broken entry yields a finding`).toBeGreaterThan(0);
         expect(
           findings.filter((line) => !line.toLowerCase().includes(host)),
           `${host}: every finding names its host`,
         ).toEqual([]);
       }
     });
  ```

- Task 21 `.bkit/core/engine/install/shell-permissions.test.ts` "writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner" — taken over from Task 14; recorded `red` after the rewrite

  ```diff
   it("writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner", async () => {
     const perms = await loadShellPerms();
     const text = perms.buildCodexRules();
     const prompts = codexPromptRules(text);
     expect(prompts.length).toBeGreaterThan(0);
     const patterns = prompts.map((rule) => rule.pattern);
  -  expect(patterns).toContainEqual(["bkit", "decisions", "apply", "--by=owner"]);
  -  expect(patterns).toContainEqual(["bkit", "decisions", "apply", "--by", "owner"]);
  +  expect(patterns).toContainEqual(["npx", "bkit", "decisions", "apply", "--by=owner"]);
  +  expect(patterns).toContainEqual(["npx", "bkit", "decisions", "apply", "--by", "owner"]);
     for (const rule of prompts) {
       const label = JSON.stringify(rule.pattern);
       expect(rule.justification, label).toEqual(expect.stringMatching(/\S/));
       expect(examplesOf(rule, "match").length, `${label}: match examples`).toBeGreaterThan(0);
       expect(examplesOf(rule, "not_match").length, `${label}: not_match examples`).toBeGreaterThan(0);
       for (const cmd of examplesOf(rule, "match")) {
         expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} match: ${cmd}`).toBe("ask");
       }
       for (const cmd of examplesOf(rule, "not_match")) {
         expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} not_match: ${cmd}`).toBe(
           "allow",
         );
       }
     }
     // flag-first: a prefix rule matches from the first word
     for (const cmd of [
  -    "bkit decisions apply --by=owner",
  -    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  -    "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
  +    "npx bkit decisions apply --by=owner",
  +    "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  +    "npx bkit decisions apply --by owner --file=d.md --answer=Q1=A",
     ]) {
       expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("ask");
     }
     for (const cmd of NON_OWNER_APPLY_COMMANDS) {
       expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("allow");
     }
     // a forbidden rule still denies
     expect(perms.evaluateCodexShellVerdict(text, "git push --force origin HEAD")).toBe("deny");
   
     const opencodeBash = perms.buildOpencodeShellPermissions();
  -  // the ask globs start with a bkit program form; the `"$B"` variable form is left to the guard hook
  -  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => !c.startsWith('"$B"'))) {
  -    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
  -  }
  -  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => c.startsWith('"$B"'))) {
  +  // only the standard form asks; the bare, relative-path, `cli.js` and `"$B"` forms are left
  +  // to the guard hook, which refuses them
  +  for (const cmd of OWNER_APPLY_COMMANDS) {
       expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
     }
  +  expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
     for (const cmd of NON_OWNER_APPLY_COMMANDS) {
       expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
     }
     expect(evaluateOpencodeBash(opencodeBash, "git push --force origin dev")).toBe("deny");
   
     // a command that only quotes the owner-answer phrase gets no prompt rule and no ask glob
     for (const cmd of QUOTE_ONLY_COMMANDS) {
       expect(perms.evaluateCodexShellVerdict(text, cmd), `codex quote-only: ${cmd}`).toBe("allow");
       expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode quote-only: ${cmd}`).toBe("allow");
     }
     // the parity check holds the generated OpenCode ask globs to that: they report nothing, and a
     // leading-`*` ask glob that also asks for a quote-only command is reported for OpenCode
     expect(perms.verifyShellPermissionParity()).toEqual([]);
     const findings = perms.verifyShellPermissionParity({
       extraAsk: { opencode: ["*decisions apply --by=owner *"] },
     });
     expect(findings.length).toBeGreaterThan(0);
     expect(findings.every((line) => line.startsWith("opencode"))).toBe(true);
     expect(findings.join("\n")).toMatch(/opencode ask: .*(echo|git commit|gh issue comment|printf)/);
   });
  ```

- Task 21 `.bkit/core/engine/install/shell-permissions.test.ts` "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs" — taken over from Task 10; recorded `red` after the rewrite

  ```diff
   it("the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs", async () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
     const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
       permissions: { ask?: string[] };
     };
     for (const rows of [rowsOf(claude.ask), rowsOf(rendered.permissions.ask)]) {
       expect(rows.length).toBeGreaterThan(0);
       expect(new Set(rows).size).toBe(rows.length);
  -    for (const row of BARE_OWNER_ASK_ROWS) expect(rows, row).toContain(row);
  -    for (const row of rows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
  +    for (const row of BARE_OWNER_ASK_ROWS) expect(rows, row).not.toContain(row);
  +    for (const row of rows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
     }
     expect([...rowsOf(rendered.permissions.ask)].sort()).toEqual([...rowsOf(claude.ask)].sort());
   
     const opencodeBash = perms.buildOpencodeShellPermissions();
     expect(Object.keys(opencodeBash)).not.toContain("curl *");
     expect(Object.keys(opencodeBash)).not.toContain("wget *");
     const effects = Object.entries(opencodeBash);
     const askGlobs = effects.filter(([, effect]) => effect === "ask").map(([glob]) => glob);
     expect(askGlobs.length).toBeGreaterThan(0);
     for (const glob of askGlobs) {
       expect(glob, `OpenCode ask glob ${glob}`).toMatch(ANCHORED_OWNER_ASK_GLOB);
  +    expect(glob, `OpenCode ask glob ${glob}`).toMatch(STANDARD_OWNER_ASK_GLOB);
       expect(glob.startsWith("*"), `OpenCode ask glob ${glob} starts with a bare *`).toBe(false);
     }
     expect(
       effects.filter(([, effect]) => effect !== "ask").every(([, effect]) => effect === "deny"),
     ).toBe(true);
     // OpenCode takes the last matching glob, so every ask glob comes before the first deny glob
     const effectOrder = Object.values(opencodeBash);
     const lastAsk = effectOrder.lastIndexOf("ask");
     const firstDeny = effectOrder.indexOf("deny");
     expect(firstDeny).toBeGreaterThanOrEqual(0);
     expect(lastAsk).toBeLessThan(firstDeny);
  -  expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("ask");
  +  // only the standard form asks; the bare form is left to the guard, which refuses it
  +  expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("allow");
  +  expect(
  +    evaluateOpencodeBash(opencodeBash, '"/repo/node_modules/.bin/bkit" decisions apply --by=owner'),
  +  ).toBe("ask");
     expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
  -  // bkit's own Claude ask rows start with a bkit program form, never a bare `*`
  +  expect(
  +    evaluateOpencodeBash(
  +      opencodeBash,
  +      'sudo "/repo/node_modules/.bin/bkit" decisions apply --by=owner',
  +    ),
  +  ).toBe("deny");
  +  // bkit's own Claude ask rows name only the standard form, never a bare `*`
     for (const row of rowsOf(claude.ask)) {
       expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
  +    expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
     }
     expect(perms.verifyShellPermissionParity()).toEqual([]);
   });
  ```

- Task 21 `.bkit/core/engine/install/shell-permissions.test.ts` "writes the decisions apply --by=owner ask row for every CLI form" — taken over from Task 10; recorded `red` after the rewrite

  ```diff
   it("writes the decisions apply --by=owner ask row for every CLI form", async () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
     const ownRows = rowsOf(claude.ask);
  -  for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).toContain(row);
  -  for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
  -  // the rows the generator owns are anchored: a path, `cli.js` or bare form asks, `"$B"` is left to the hook
  -  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => !c.startsWith('"$B"'))) {
  -    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
  +  expect(ownRows.length).toBeGreaterThan(0);
  +  for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).not.toContain(row);
  +  for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
  +  // only the standard form, with and without `cd * && `, asks; the bare, `--by owner`,
  +  // path, `cli.js` and `"$B"` forms are left to the guard, which refuses them
  +  for (const cmd of OWNER_APPLY_COMMANDS) {
  +    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
     }
  -  expect(
  -    evaluateClaudeBash(claude, '"$B" decisions apply --file=d.md --by=owner --answer=Q1=A'),
  -  ).toBe("allow");
  +  expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
     for (const cmd of NON_OWNER_APPLY_COMMANDS) {
       expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
     }
   
     // the rendered settings carry the rows in permissions.ask and keep a non-bkit ask entry
     const raw = JSON.stringify({
       permissions: { allow: [], deny: [], ask: ["WebFetch(domain:example.com)"] },
     });
     const rendered = JSON.parse(perms.renderClaudeSettingsJson(raw)) as {
       permissions: { deny: string[]; ask?: string[] };
     };
     const askRows = rowsOf(rendered.permissions.ask);
     expect(askRows).toContain("WebFetch(domain:example.com)");
     for (const row of ownRows) expect(askRows, row).toContain(row);
  -  expect(askRows.filter((row) => row === BARE_OWNER_ASK_ROWS[0])).toHaveLength(1);
  -  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => !c.startsWith('"$B"'))) {
  -    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
  -  }
  +  expect(askRows.filter((row) => row === ownRows[0])).toHaveLength(1);
  +  expectOnlyStandardAsks("rendered", (cmd) => evaluateClaudeBash(rendered.permissions, cmd));
     // rendering twice does not duplicate a row
     const again = JSON.parse(perms.renderClaudeSettingsJson(JSON.stringify(rendered))) as {
       permissions: { ask?: string[] };
     };
     expect(rowsOf(again.permissions.ask)).toEqual(askRows);
   });
  ```

- Task 21 `.bkit/core/engine/install/shell-permissions.test.ts` "the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone" — taken over from Task 10; recorded `red` after the rewrite

  ```diff
   it("the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone", async () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
     const opencodeBash = perms.buildOpencodeShellPermissions();
     const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
       permissions: { deny: string[]; ask?: string[] };
     };
     // no row or glob starts with a bare `*`
     for (const row of rowsOf(claude.ask)) expect(row, row).toMatch(ANCHORED_OWNER_ASK_ROW);
     const askGlobs = Object.entries(opencodeBash)
       .filter(([, effect]) => effect === "ask")
       .map(([glob]) => glob);
     expect(askGlobs.length).toBeGreaterThan(0);
     for (const glob of askGlobs) expect(glob.startsWith("*"), `ask glob ${glob}`).toBe(false);
  -  // the bkit program forms still ask, on both hosts
  -  for (const cmd of ANCHORED_ASK_COMMANDS) {
  +  // of the bkit program forms, only the standard form asks, on both hosts; `bkit`,
  +  // `./node_modules/.bin/bkit`, `pnpm bkit`, `npx bkit` and the rest are refused by the guard
  +  for (const cmd of ANCHORED_ASK_COMMANDS_STANDARD) {
       expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
       expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
       expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
     }
  +  for (const cmd of ANCHORED_ASK_COMMANDS_OTHER) {
  +    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
  +    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
  +    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
  +  }
  +  expect(ANCHORED_ASK_COMMANDS_STANDARD.length).toBeGreaterThan(0);
  +  expect(ANCHORED_ASK_COMMANDS_OTHER).toContain("bkit decisions apply --by=owner");
  +  expect(ANCHORED_ASK_COMMANDS_OTHER).toContain("npx bkit decisions apply --by=owner");
     // a command that only quotes the phrase in another program's arguments gets no ask
     for (const cmd of QUOTE_ONLY_COMMANDS) {
       expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
       expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
       expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
     }
     // the deny globs still win: every ask glob comes before the first deny glob
     const effectOrder = Object.values(opencodeBash);
     expect(effectOrder.lastIndexOf("ask")).toBeLessThan(effectOrder.indexOf("deny"));
     expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
     expect(perms.verifyShellPermissionParity()).toEqual([]);
   });
  ```

- Task 21 `.bkit/core/engine/install/shell-permissions.test.ts` "the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit" — taken over from Task 17; recorded `red` after the rewrite

  ```diff
   it("the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit", async () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
     const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
       permissions: { deny: string[]; ask?: string[] };
     };
     const opencodeBash = perms.buildOpencodeShellPermissions();
     const forms = [
       "node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
       "../node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
       '"./node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
       "node_modules/.bin/bkit decisions apply --file=d.md --by owner --answer=Q1=A",
       "cd /repo && node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
     ];
  +  // the relative path forms are not the standard form: the guard refuses them, and no row asks
     for (const cmd of forms) {
  -    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
  -    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
  -    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
  +    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
  +    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
  +    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
     }
  +  // the standard form, a double-quoted absolute path, asks
  +  expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
  +  expectOnlyStandardAsks("rendered", (cmd) => evaluateClaudeBash(rendered.permissions, cmd));
  +  expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
     // no row or glob starts with a bare `*`, and the deny globs still win
     for (const row of rowsOf(claude.ask)) {
       expect(/^Bash\(\*/.test(row), `own ask row ${row}`).toBe(false);
     }
     const askGlobs = Object.entries(opencodeBash)
       .filter(([, effect]) => effect === "ask")
       .map(([glob]) => glob);
     for (const glob of askGlobs) expect(glob.startsWith("*"), `ask glob ${glob}`).toBe(false);
     const effectOrder = Object.values(opencodeBash);
     expect(effectOrder.lastIndexOf("ask")).toBeLessThan(effectOrder.indexOf("deny"));
     expect(
       evaluateOpencodeBash(opencodeBash, "sudo node_modules/.bin/bkit decisions apply --by=owner"),
     ).toBe("deny");
     expect(perms.verifyShellPermissionParity()).toEqual([]);
   });
  ```

- Task 21 `.bkit/core/engine/install/shell-permissions.test.ts` "verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches" — taken over from Task 17; recorded `red` after the rewrite

  ```diff
   it("verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches", async () => {
     const perms = await loadShellPerms();
     expect(perms.verifyShellPermissionParity()).toEqual([]);
     const findings = perms.verifyShellPermissionParity({
       dropRendered: { claude: ["decisions-apply-owner"], opencode: ["decisions-apply-owner"] },
     });
     const text = findings.join("\n");
     expect(findings.length).toBeGreaterThan(0);
  -  expect(text).toContain("node_modules/.bin/bkit decisions apply --by=owner");
     expect(text).toMatch(/claude/);
     expect(text).toMatch(/opencode/);
  +  // the reported forms are the standard form only: the guard refuses every other spelling
  +  const reported = uncoveredFindingCommands(findings);
  +  expect(reported.length).toBeGreaterThan(0);
  +  for (const cmd of reported) expect(cmd, cmd).toMatch(STANDARD_OWNER_COMMAND);
  +  expect(text).toMatch(/"\/[^"]*\/bkit" decisions apply --by=owner/);
  +  expect(text).not.toContain('"node_modules/.bin/bkit decisions apply --by=owner');
   });
  ```

- Task 21 `.bkit/core/engine/install/shell-permissions.test.ts` "the owner-answer ask rows ask for a quoted or variable --by value" — taken over from Task 18; recorded `red` after the rewrite

  ```diff
   it("the owner-answer ask rows ask for a quoted or variable --by value", async () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
     const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
       permissions: { deny: string[]; ask?: string[] };
     };
     const opencodeBash = perms.buildOpencodeShellPermissions();
  -  const forms = [
  +  // only the standard form's plain `--by=owner` first asks; a quoted value, `--by owner` and a
  +  // bare `bkit` are not the standard form, so the guard refuses them and no row asks
  +  const notStandard = [
       'bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
  +    'bkit decisions apply --file=d.md --answer=Q1=A --by="owner"',
  +    'bkit decisions apply --file=d.md --by="owner" --answer=Q1=A',
  +    'cd /repo && bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
  +    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  +    "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
  +    '"/repo/node_modules/.bin/bkit" decisions apply --by="owner" --file=d.md --answer=Q1=A',
  +    '"/repo/node_modules/.bin/bkit" decisions apply --by owner --file=d.md --answer=Q1=A',
  +  ];
  +  for (const cmd of notStandard) {
  +    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
  +    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
  +    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
  +  }
  +  const standard = '"/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md';
  +  expect(evaluateClaudeBash(claude, standard)).toBe("ask");
  +  expect(evaluateClaudeBash(rendered.permissions, standard)).toBe("ask");
  +  expect(evaluateOpencodeBash(opencodeBash, standard)).toBe("ask");
  +  // the four spellings only an agent getting around the prompt writes are left to the hook
  +  const leftToHook = [
       "bkit decisions apply --by='owner' --file=d.md --answer=Q1=A",
       'bkit decisions apply "--by=owner" --file=d.md --answer=Q1=A',
       'bkit decisions apply --by="$WHO" --file=d.md --answer=Q1=A',
       "bkit decisions apply --by=$WHO --file=d.md --answer=Q1=A",
  -    'bkit decisions apply --file=d.md --answer=Q1=A --by="owner"',
  -    'bkit decisions apply --file=d.md --by="owner" --answer=Q1=A',
  -    'cd /repo && bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
     ];
  -  for (const cmd of forms) {
  -    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
  -    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
  -    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
  +  for (const cmd of leftToHook) {
  +    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
  +    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
  +    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
     }
     // a non-owner quoted value gets no ask
     for (const cmd of [
       'bkit decisions apply --by="worker" --file=d.md --answer=Q1=A',
       "bkit decisions apply --by='manager' --file=d.md --answer=Q1=A",
     ]) {
       expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
       expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
     }
     const effectOrder = Object.values(opencodeBash);
     expect(effectOrder.lastIndexOf("ask")).toBeLessThan(effectOrder.indexOf("deny"));
     expect(perms.verifyShellPermissionParity()).toEqual([]);
   });
  ```

- Task 21 `.bkit/core/engine/install/shell-permissions.test.ts` "the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms" — taken over from Task 19; recorded `red` after the rewrite

  ```diff
   it("the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms", async () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
     const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
       permissions: { deny: string[]; ask?: string[] };
     };
     const opencodeBash = perms.buildOpencodeShellPermissions();
     const forms = [
       "pnpm -s bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
       "npx @cbartens/bkit decisions apply --by owner --file=d.md --answer=Q1=A",
       'node "./dist/cli.js" decisions apply --by=owner --file=d.md --answer=Q1=A',
       '"node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
       "cd /repo; bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
       "cd /repo && pnpm -s bkit decisions apply --by owner --file=d.md --answer=Q1=A",
       "pnpm -s bkit decisions apply --file=d.md --answer=Q1=A --by=owner",
     ];
  +  // these forms are not the standard form: the guard refuses them, and no row or glob asks
     for (const cmd of forms) {
  -    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
  -    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
  -    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
  +    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
  +    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
  +    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
     }
     // no row or glob starts with a bare `*`, and the deny globs still win
     for (const row of rowsOf(claude.ask)) {
       expect(/^Bash\(\*/.test(row), `own ask row ${row}`).toBe(false);
     }
     const effectOrder = Object.values(opencodeBash);
     expect(effectOrder.lastIndexOf("ask")).toBeLessThan(effectOrder.indexOf("deny"));
  -  // the parity check runs these forms through the rows and finds none missing
  +  // the parity check runs only the standard form through the rows and finds none missing
     expect(perms.verifyShellPermissionParity()).toEqual([]);
     const findings = perms.verifyShellPermissionParity({
       dropRendered: { claude: ["decisions-apply-owner"], opencode: ["decisions-apply-owner"] },
     });
     const text = findings.join("\n");
  -  expect(text).toContain("pnpm -s bkit decisions apply --by=owner");
  -  expect(text).toContain("npx @cbartens/bkit decisions apply --by=owner");
  +  expect(text).not.toContain("pnpm -s bkit decisions apply --by=owner");
  +  expect(text).not.toContain("npx @cbartens/bkit decisions apply --by=owner");
  +  const reported = uncoveredFindingCommands(findings);
  +  expect(reported.length).toBeGreaterThan(0);
  +  for (const cmd of reported) expect(cmd, cmd).toMatch(STANDARD_OWNER_COMMAND);
   });
  ```

- Task 22 `.bkit/core/engine/install/shell-permissions.test.ts` "the rendered OpenCode config denies sudo bkit decisions apply --by=owner" — taken over from Task 6; recorded `red` after the rewrite

  ```diff
     it("the rendered OpenCode config denies sudo bkit decisions apply --by=owner", async () => {
       const perms = await loadShellPerms();
       const opencodeBash = perms.buildOpencodeShellPermissions();
   
  -    expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
  -    expect(
  -      evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by owner --file=d.md"),
  -    ).toBe("deny");
  -    expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("ask");
  +    const standard = '"/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md';
  +    // the rendered map is what install writes: the shared source's base keys, then the generated ask and deny globs
  +    const sharedBash = readSharedOpencodeBash() as Record<string, "deny" | "ask" | "allow">;
  +    const renderedBash = perms.buildOpencodeShellPermissions(sharedBash);
  +    expect(Object.keys(renderedBash)[0]).toBe("*");
  +    expect(renderedBash["*"]).toBe("allow");
  +    // the generated globs and the rendered OpenCode config agree
  +    for (const [label, bash] of [
  +      ["generated", opencodeBash],
  +      ["rendered", renderedBash],
  +    ] as const) {
  +      expect(evaluateOpencodeBash(bash, "sudo bkit decisions apply --by=owner"), label).toBe(
  +        "deny",
  +      );
  +      expect(
  +        evaluateOpencodeBash(bash, "sudo bkit decisions apply --by owner --file=d.md"),
  +        label,
  +      ).toBe("deny");
  +      expect(evaluateOpencodeBash(bash, `sudo ${standard}`), label).toBe("deny");
  +      // only the standard form asks; the bare form is left to the guard, which refuses it
  +      expect(evaluateOpencodeBash(bash, standard), label).toBe("ask");
  +      expect(evaluateOpencodeBash(bash, "bkit decisions apply --by=owner"), label).toBe("allow");
  +    }
       expect(perms.verifyShellPermissionParity()).toEqual([]);
     });
  ```

- Task 22 `.bkit/core/engine/install/modules/index.integration.test.ts` "decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict" — taken over from Task 2; recorded `red` after the rewrite

  ```diff
     it("decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict", () => {
       const codexRules = buildCodexRules();
  -    for (const cmd of [...OWNER_APPLY_FLAG_FIRST, ...OWNER_APPLY_GLOB_ONLY]) {
  -      // the installed permission files ask, and the prompting hosts' guard asks too
  -      expect({ cmd, host: "claude", v: claudeShellVerdict(cmd) }).toEqual({
  -        cmd,
  -        host: "claude",
  -        v: "ask",
  -      });
  -      expect({ cmd, host: "claude hook", v: claudeHookVerdict(cmd) }).toEqual({
  -        cmd,
  -        host: "claude hook",
  -        v: "ask",
  -      });
  -      expect({ cmd, host: "opencode", v: opencodeVerdict("bash", cmd) }).toEqual({
  -        cmd,
  -        host: "opencode",
  -        v: "ask",
  -      });
  -      expect({ cmd, host: "cursor hook", v: cursorVerdict({ command: cmd }) }).toEqual({
  -        cmd,
  -        host: "cursor hook",
  -        v: "ask",
  -      });
  -      // outside a managed run the hooks of hosts that cannot prompt leave the call to the host
  -      expect({ cmd, host: "codex hook", v: codexVerdict(cmd) }).toEqual({
  -        cmd,
  -        host: "codex hook",
  -        v: "allow",
  -      });
  -      expect({ cmd, host: "antigravity hook", v: antigravityShellVerdict(cmd) }).toEqual({
  +    const { repo, bkit } = ownerAnswerRepo();
  +    try {
  +      // The quoted-path standard form asks on Claude and OpenCode. Codex refuses it because
  +      // its standard form is npx bkit; Antigravity leaves it to the host outside a managed run.
  +      for (const cmd of [
  +        `"${bkit}" decisions apply --by=owner`,
  +        `"${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
  +        `cd "${repo}" && "${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
  +      ]) {
  +        expect({
  +          cmd,
  +          claude: claudeShellVerdict(cmd),
  +          opencode: opencodeVerdict("bash", cmd),
  +        }).toEqual({ cmd, claude: "ask", opencode: "ask" });
  +        expect({ cmd, hooks: ownerHookVerdicts(repo, cmd) }).toEqual({
  +          cmd,
  +          hooks: { claude: "ask", cursor: "ask", codex: "deny", antigravity: "allow" },
  +        });
  +        // Codex prompt rules name only npx bkit, so the quoted path gets no rule prompt.
  +        expect({ cmd, codex: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
  +          cmd,
  +          codex: "allow",
  +        });
  +      }
  +      // the bare, `--by owner`, absolute-path and cli.js forms: no Claude or OpenCode row asks,
  +      // and every host's guard refuses them
  +      for (const cmd of [...OWNER_APPLY_FLAG_FIRST, ...OWNER_APPLY_GLOB_ONLY]) {
  +        expect({
  +          cmd,
  +          claude: claudeShellVerdict(cmd),
  +          opencode: opencodeVerdict("bash", cmd),
  +        }).toEqual({ cmd, claude: "allow", opencode: "allow" });
  +        expect({ cmd, hooks: ownerHookVerdicts(repo, cmd) }).toEqual({
  +          cmd,
  +          hooks: { claude: "deny", cursor: "deny", codex: "deny", antigravity: "deny" },
  +        });
  +      }
  +    } finally {
  +      fs.rmSync(repo, { recursive: true, force: true });
  +    }
  +    for (const cmd of OWNER_APPLY_FLAG_FIRST) {
  +      expect({ cmd, host: "codex", v: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
           cmd,
  -        host: "antigravity hook",
  +        host: "codex",
           v: "allow",
         });
       }
  -    for (const cmd of OWNER_APPLY_FLAG_FIRST) {
  +    for (const cmd of [
  +      "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  +      "npx bkit decisions apply --by owner --file=d.md --answer=Q1=A",
  +    ]) {
         expect({ cmd, host: "codex", v: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
           cmd,
           host: "codex",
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

- Task 22 `.bkit/core/engine/checks/before/files.integration.test.ts` "detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json" — taken over from Task 10; recorded `red` after the rewrite

  ```diff
     it("detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json", () => {
       const relPath = ".claude/settings.json";
       const rendered = JSON.parse(
         renderClaudeSettingsJson(fs.readFileSync(findTemplateSource(relPath)!, "utf-8")),
       ) as { permissions: { ask?: string[] } & Record<string, unknown> } & Record<string, unknown>;
       const askRows = [rendered.permissions.ask]
         .flat()
         .filter((row): row is string => typeof row === "string");
       const ownerRows = askRows.filter((row) => row.includes("decisions apply"));
  -    expect(ownerRows).toEqual(
  -      expect.arrayContaining([
  -        "Bash(bkit decisions apply --by=owner)",
  -        "Bash(bkit decisions apply * --by owner *)",
  -      ]),
  -    );
  +    expect(ownerRows.length).toBeGreaterThan(0);
  +    // the rows name only the standard form: a double-quoted absolute `/bkit` path with
  +    // `--by=owner` first, with or without `cd * && `; the bare rows are gone
  +    expect(ownerRows).not.toContain("Bash(bkit decisions apply --by=owner)");
  +    expect(ownerRows).not.toContain("Bash(bkit decisions apply * --by owner *)");
  +    for (const row of ownerRows) {
  +      expect(row, row).toMatch(
  +        /^Bash\((?:cd \* && )?"\/[^"]*\/bkit" decisions apply --by=owner(?: \*)?\)$/,
  +      );
  +    }
       // the rows start with a bkit program form, never a bare `*`
       for (const row of ownerRows) expect(row.startsWith("Bash(*"), row).toBe(false);
       fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
       const writeConsumer = (ask: string[] | undefined) =>
         fs.writeFileSync(
           path.join(tmpDir, relPath),
           JSON.stringify({ ...rendered, permissions: { ...rendered.permissions, ask } }, null, 2),
           "utf-8",
         );
   
       // the full render, and the render plus a consumer's own ask row, carry no drift
       writeConsumer(askRows);
       expect(detectTier2JsonDrift(tmpDir, relPath)).toBeNull();
       writeConsumer([...askRows, "WebFetch(domain:example.com)"]);
       expect(detectTier2JsonDrift(tmpDir, relPath)).toBeNull();
   
  -    // one --by=owner ask row dropped
  +    // one standard-form --by=owner ask row dropped
       writeConsumer(askRows.filter((row) => row !== ownerRows[0]));
       const oneMissing = detectTier2JsonDrift(tmpDir, relPath);
       expect(oneMissing?.id).toBe("tier2-json-drift");
       expect(oneMissing?.severity).toBe("advisory");
       expect(oneMissing?.detect).toContain("permissions.ask");
   
  +    // a settings file holding only the old bare rows misses every standard-form row
  +    writeConsumer([
  +      "Bash(bkit decisions apply --by=owner)",
  +      "Bash(bkit decisions apply * --by owner *)",
  +    ]);
  +    const oldRowsOnly = detectTier2JsonDrift(tmpDir, relPath);
  +    expect(oldRowsOnly?.id).toBe("tier2-json-drift");
  +    expect(oldRowsOnly?.detect).toContain("permissions.ask");
  +
       // the whole ask list gone
       writeConsumer(undefined);
       const allMissing = detectTier2JsonDrift(tmpDir, relPath);
       expect(allMissing?.id).toBe("tier2-json-drift");
       expect(allMissing?.detect).toContain("permissions.ask");
     });
  ```

- Task 23 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path" — taken over from Task 20; recorded `red` after the rewrite

  ```diff
   it("every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path", () => {
     const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
       classifyShell: Classify;
     };
     const repo = ownerAnswerRepo();
     const bkit = resolveBkitBinary(repo);
     const dirnameForm =
       '"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md';
     // each non-standard form and the exact retry its refusal must name
     const forms: [string, string][] = [
       [
         "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
         standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
       ],
       [
         "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
         standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
       ],
       [
         'bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
         standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
       ],
       [
         "pnpm -s bkit decisions apply --by=owner --file=d.md",
         standardOwnerAnswer(bkit, "--file=d.md"),
       ],
       [
         "npx @cbartens/bkit decisions apply --by=owner --file=d.md",
         standardOwnerAnswer(bkit, "--file=d.md"),
       ],
       [
         "node_modules/.bin/bkit decisions apply --by=owner --file=d.md",
         standardOwnerAnswer(bkit, "--file=d.md"),
       ],
       [`${bkit} decisions apply --by=owner --file=d.md`, standardOwnerAnswer(bkit, "--file=d.md")],
       [dirnameForm, standardOwnerAnswer(bkit, "--file=d.md")],
       [`"${bkit}" decisions apply --file=d.md --by=owner`, standardOwnerAnswer(bkit, "--file=d.md")],
     ];
     for (const host of ALL_HOSTS) {
       for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
         for (const [command, retry] of forms) {
           const verdict = classifyShell(command, host, guardedCtx(repo, mode));
           expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
             host,
             mode,
             command,
             tier: "deny",
             table: "hard",
           });
  -        expectRetryFix(verdict?.fix, retry, `${host} ${mode} ${command}`);
  +        const hostRetry = codexRetry(bkit, retry, host);
  +        expectRetryFix(verdict?.fix, hostRetry, `${host} ${mode} ${command}`);
         }
       }
     }
  +  for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
  +    const verdict = classifyShell(
  +      "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  +      "codex",
  +      guardedCtx(repo, mode),
  +    );
  +    expect(verdict?.tier).toBe(codexOwnerTiers[mode]);
  +  }
  +  expect(
  +    classifyShell(
  +      "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  +      "codex",
  +      guardedCtx(repo, "managed"),
  +    )?.fix,
  +  ).toContain("NEVER apply a decision as the owner");
     // each retry the guard names is the standard form, so it asks on Claude in every mode
     for (const [, retry] of forms) {
       for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
         expect(
           classifyShell(retry, "claude", guardedCtx(repo, mode)),
           `${mode} ${retry}`,
         ).toMatchObject({
           tier: "ask",
           id: "decisions-apply-owner",
         });
       }
     }
   });
  ```

- Task 23 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md" — taken over from Task 20; recorded `red` after the rewrite

  ```diff
   it(
     "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md",
     async () => {
       const record = ownerAskRecord();
       // one row per host, each with a result and a guard verdict
       expect(Object.keys(record).sort()).toEqual(OWNER_ASK_HOSTS.map(([, host]) => host).sort());
       for (const [, host] of OWNER_ASK_HOSTS) {
         expect({ host, result: record[host]?.result }).toEqual({
           host,
           result: expect.any(String),
         });
         expect({ host, verdict: record[host]?.verdict }).toEqual({
           host,
           verdict: expect.any(String),
         });
       }
       // Claude Code prompts through the guard; Cursor and Antigravity keep the refusal
       expect(record.claude?.verdict).toBe("ask");
       // Cursor ran no bkit hook and no prompt in the #1282 field tests, so it refuses (needs #1289)
       expect(record.cursor?.result).not.toBe("not run");
       expect(record.cursor?.verdict).toBe("refuse");
       expect(record.antigravity?.verdict).toBe("refuse");
       // Codex and OpenCode leave the call to their own row only after they prompted or refused
       for (const host of ["codex", "opencode"] as MatrixHost[]) {
         expect({ host, result: record[host]?.result, verdict: record[host]?.verdict }).toEqual({
           host,
           result: record[host]?.result,
           verdict: verdictForResult(record[host]?.result),
         });
       }
       // the guard's real managed-run verdict for the standard form matches the record on every host
       const repo = contextRepo("managed");
       const bkit = pinBkit(repo);
       for (const [, host] of OWNER_ASK_HOSTS) {
         for (const command of [
  -        standardOwnerApply(bkit),
  -        standardOwnerApply(bkit, "--file=d.md --answer=Q1=A"),
  +        standardOwnerApply(bkit).replace(`"${bkit}"`, ownerPrograms(bkit)[host]),
  +        standardOwnerApply(bkit, "--file=d.md --answer=Q1=A").replace(
  +          `"${bkit}"`,
  +          ownerPrograms(bkit)[host],
  +        ),
         ]) {
           expect({ host, command, decision: await ownerApplyDecision(host, repo, command) }).toEqual({
             host,
             command,
             decision: OWNER_ASK_DECISION[String(record[host]?.verdict)],
           });
         }
         // the bare and `--by owner` forms are not the standard form: refused on every host
         for (const command of [OWNER_APPLY, OWNER_APPLY_SPACE]) {
           expect({ host, command, decision: await ownerApplyDecision(host, repo, command) }).toEqual({
             host,
             command,
             decision: "deny",
           });
         }
       }
  +    const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-codex-standard-"));
  +    try {
  +      const result = hostCall(
  +        "codex",
  +        repo,
  +        state,
  +      )("npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A");
  +      expect(result.decision).toBe("deny");
  +      expect(result.raw).toContain("NEVER apply a decision as the owner from a bkit-manage run");
  +      expect(result.raw).not.toContain("not in the standard form");
  +    } finally {
  +      fs.rmSync(state, { recursive: true, force: true });
  +    }
     },
     localLimit(240_000),
   );
  ```

- Task 26 `.bkit/core/engine/install/shell-permissions.test.ts` "writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner" — taken over from Task 21; recorded `red` after the rewrite

  ```diff
   it("writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner", async () => {
     const perms = await loadShellPerms();
     const text = perms.buildCodexRules();
     const prompts = codexPromptRules(text);
     expect(prompts.length).toBeGreaterThan(0);
     const patterns = prompts.map((rule) => rule.pattern);
  -  expect(patterns).toContainEqual(["bkit", "decisions", "apply", "--by=owner"]);
  -  expect(patterns).toContainEqual(["bkit", "decisions", "apply", "--by", "owner"]);
  +  expect(patterns).toContainEqual(["npx", "bkit", "decisions", "apply", "--by=owner"]);
  +  expect(patterns).toContainEqual(["npx", "bkit", "decisions", "apply", "--by", "owner"]);
     for (const rule of prompts) {
       const label = JSON.stringify(rule.pattern);
       expect(rule.justification, label).toEqual(expect.stringMatching(/\S/));
       expect(examplesOf(rule, "match").length, `${label}: match examples`).toBeGreaterThan(0);
       expect(examplesOf(rule, "not_match").length, `${label}: not_match examples`).toBeGreaterThan(0);
       for (const cmd of examplesOf(rule, "match")) {
         expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} match: ${cmd}`).toBe("ask");
       }
       for (const cmd of examplesOf(rule, "not_match")) {
         expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} not_match: ${cmd}`).toBe(
           "allow",
         );
       }
     }
     // flag-first: a prefix rule matches from the first word
     for (const cmd of [
  -    "bkit decisions apply --by=owner",
  -    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  -    "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
  +    "npx bkit decisions apply --by=owner",
  +    "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  +    "npx bkit decisions apply --by owner --file=d.md --answer=Q1=A",
     ]) {
       expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("ask");
     }
     for (const cmd of NON_OWNER_APPLY_COMMANDS) {
       expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("allow");
     }
     // a forbidden rule still denies
     expect(perms.evaluateCodexShellVerdict(text, "git push --force origin HEAD")).toBe("deny");
   
     const opencodeBash = perms.buildOpencodeShellPermissions();
     // only the standard form asks; the bare, relative-path, `cli.js` and `"$B"` forms are left
     // to the guard hook, which refuses them
     for (const cmd of OWNER_APPLY_COMMANDS) {
       expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
     }
     expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
     for (const cmd of NON_OWNER_APPLY_COMMANDS) {
       expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
     }
     expect(evaluateOpencodeBash(opencodeBash, "git push --force origin dev")).toBe("deny");
   
     // a command that only quotes the owner-answer phrase gets no prompt rule and no ask glob
     for (const cmd of QUOTE_ONLY_COMMANDS) {
       expect(perms.evaluateCodexShellVerdict(text, cmd), `codex quote-only: ${cmd}`).toBe("allow");
       expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode quote-only: ${cmd}`).toBe("allow");
     }
     // the parity check holds the generated OpenCode ask globs to that: they report nothing, and a
     // leading-`*` ask glob that also asks for a quote-only command is reported for OpenCode
     expect(perms.verifyShellPermissionParity()).toEqual([]);
     const findings = perms.verifyShellPermissionParity({
       extraAsk: { opencode: ["*decisions apply --by=owner *"] },
     });
     expect(findings.length).toBeGreaterThan(0);
     expect(findings.every((line) => line.startsWith("opencode"))).toBe(true);
     expect(findings.join("\n")).toMatch(/opencode ask: .*(echo|git commit|gh issue comment|printf)/);
   });
  ```

- Task 26 `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory" — taken over from Task 7; recorded `red` after the rewrite

  ```diff
     it("bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory", () => {
       fs.mkdirSync(path.join(tmpDir, ".codex", "rules"), { recursive: true });
  -    fs.writeFileSync(path.join(tmpDir, ".codex", "rules", "bkit.rules"), bkitOwnerCodexRules());
  +    const rules = bkitOwnerCodexRules()
  +      .replaceAll('pattern = ["bkit"', 'pattern = ["npx", "bkit"')
  +      .replaceAll('match = ["bkit decisions', 'match = ["npx bkit decisions');
  +    fs.writeFileSync(path.join(tmpDir, ".codex", "rules", "bkit.rules"), rules);
   
       const findings = detectHostPermissionAsks(tmpDir);
   
       expect(findings.map((f) => f.id)).not.toContain("host-local-ask-codex-rules-bkit-rules");
       expect(findings).toEqual([]);
     });
  ```

- Task 24 `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory" — taken over from Task 10; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory", () => {
  +    // the rows bkit install generates today: the standard form only (a quoted absolute path to bkit)
  +    const generatedAsk = buildClaudeShellPermissions().ask;
  +    expect(generatedAsk).toContain('Bash("/*/bkit" decisions apply --by=owner)');
  +    expect(generatedAsk).toContain('Bash("/*/bkit" decisions apply --by=owner *)');
       fs.mkdirSync(path.join(tmpDir, ".cursor"), { recursive: true });
       fs.writeFileSync(
         path.join(tmpDir, ".cursor", "cli.json"),
         JSON.stringify({
           permissions: {
             deny: ["Shell(sudo)"],
  -          ask: [
  -            "Bash(bkit decisions apply --by=owner)",
  -            "Bash(bkit decisions apply --by=owner *)",
  -            "Bash(bkit decisions apply * --by=owner)",
  -            "Bash(bkit decisions apply * --by=owner *)",
  -            "Bash(bkit decisions apply --by owner)",
  -            "Bash(bkit decisions apply --by owner *)",
  -            "Bash(bkit decisions apply * --by owner)",
  -            "Bash(bkit decisions apply * --by owner *)",
  -            "Bash(./node_modules/.bin/bkit decisions apply --by=owner)",
  -            "Bash(./node_modules/.bin/bkit decisions apply * --by owner *)",
  -            'Bash("/repo/node_modules/.bin/bkit" decisions apply --by=owner)',
  -            'Bash("/repo/node_modules/.bin/bkit" decisions apply * --by owner *)',
  -            "Bash(node */dist/cli.js decisions apply --by=owner)",
  -            "Bash(node */dist/cli.js decisions apply * --by owner *)",
  -            "Bash(pnpm exec bkit decisions apply --by=owner)",
  -            "Bash(pnpm exec bkit decisions apply * --by owner *)",
  -            "Bash(cd * && bkit decisions apply --by=owner)",
  -            "Bash(cd * && bkit decisions apply * --by owner *)",
  -          ],
  +          ask: generatedAsk,
           },
         }),
       );
   
       const findings = detectHostPermissionAsks(tmpDir);
   
       expect(findings.map((f) => f.id)).not.toContain("host-local-ask-cursor-cli-json");
       expect(findings).toEqual([]);
     });
  ```

- Task 25 `.bkit/core/engine/install/shell-permissions.test.ts` "the rendered OpenCode config denies sudo bkit decisions apply --by=owner" — taken over from Task 22; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("the rendered OpenCode config denies sudo bkit decisions apply --by=owner", async () => {
       const perms = await loadShellPerms();
       const opencodeBash = perms.buildOpencodeShellPermissions();
   
       const standard = '"/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md';
  -    // the generated globs and the rendered shared OpenCode config agree
  +    // the rendered map is what install writes: the shared source's base keys, then the generated ask and deny globs
  +    const sharedBash = readSharedOpencodeBash() as Record<string, "deny" | "ask" | "allow">;
  +    const renderedBash = perms.buildOpencodeShellPermissions(sharedBash);
  +    expect(Object.keys(renderedBash)[0]).toBe("*");
  +    expect(renderedBash["*"]).toBe("allow");
  +    // the generated globs and the rendered OpenCode config agree
       for (const [label, bash] of [
         ["generated", opencodeBash],
  -      ["rendered", readSharedOpencodeBash() as Record<string, "deny" | "ask" | "allow">],
  +      ["rendered", renderedBash],
       ] as const) {
         expect(evaluateOpencodeBash(bash, "sudo bkit decisions apply --by=owner"), label).toBe(
           "deny",
         );
         expect(
           evaluateOpencodeBash(bash, "sudo bkit decisions apply --by owner --file=d.md"),
           label,
         ).toBe("deny");
         expect(evaluateOpencodeBash(bash, `sudo ${standard}`), label).toBe("deny");
         // only the standard form asks; the bare form is left to the guard, which refuses it
         expect(evaluateOpencodeBash(bash, standard), label).toBe("ask");
         expect(evaluateOpencodeBash(bash, "bkit decisions apply --by=owner"), label).toBe("allow");
       }
       expect(perms.verifyShellPermissionParity()).toEqual([]);
     });
  ```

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

