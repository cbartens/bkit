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
| 23 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "on Codex the npx bkit owner answer is the standard form and every other spelling is refused with the npx retry command" | red | passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "managed sensitive-file owner answers ask on Claude and keep the Codex managed-run refusal" | red | passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "on Claude, Cursor, OpenCode and Antigravity the plain and npx bkit owner answers are still refused with the full-path retry command" | passed-accepted | passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path" | red | passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md" | red | passed |
| 26 | `.bkit/core/engine/install/shell-permissions.test.ts` "codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row and a prompt rule per --by=owner spelling, each with match and not_match examples" | red | passed |
| 26 | `.bkit/core/engine/install/shell-permissions.test.ts` "writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner" | red | passed |
| 26 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory" | red | passed |

## Gaps

None.

## Already landed

- Task 23 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "on Claude, Cursor, OpenCode and Antigravity the plain and npx bkit owner answers are still refused with the full-path retry command" — passed at the group's red, and the tests step accepted it: existing standard-form refusal in classifyShell .bkit/core/hooks/guardrails-tiers.js:1463 satisfies the four non-Codex hosts; no red is due

## Taken over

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

