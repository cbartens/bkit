Enforced: true
Verdict: CONCERNS
Gaps: 2
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1234-owner-answer-chat-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" | red | not passed |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the variable form of decisions apply --by=owner gets the same verdict on all five hosts" | red | passed |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md" | red | passed |
| 10 | `.bkit/core/engine/install/shell-permissions.test.ts` "the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone" | red | passed |
| 10 | `.bkit/core/engine/install/shell-permissions.test.ts` "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs" | red | passed |
| 10 | `.bkit/core/engine/install/shell-permissions.test.ts` "writes the decisions apply --by=owner ask row for every CLI form" | red | passed |
| 10 | `.bkit/core/engine/install/shell-permissions.test.ts` "generated host patterns match classifyShell on every host and fail on table drift" | red | passed |
| 10 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory" | red | passed |
| 10 | `.bkit/core/engine/checks/before/files.integration.test.ts` "detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json" | red | passed |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the owner-answer ask reason names an owner answer, not a production command" | red | not passed |
| 12 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own" | red | passed |
| 12 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "an owner answer chained with a production command in a direct chat is refused, not asked as production alone" | red | passed |
| 13 | `.bkit/core/engine/install/shell-permissions.test.ts` "verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent" | red | passed |

## Gaps

- Task 9 `not-green` — "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" failure: Cannot access 'classifyShell' before initialization — Fixable: true — log: TASK 9: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity` — not-green — Fixable: true
- Task 11 `not-green` — "the owner-answer ask reason names an owner answer, not a production command" failure: cursor chat: expected 'bkit Cursor guardrails: confirm this …' not to match /production command/i — Fixable: true — log: TASK 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the owner-answer ask reason names an owner answer, not a production command` — not-green — Fixable: true

## Taken over

- Task 9 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" — taken over from Task 1; recorded `red` after the rewrite

  ```diff
   it("decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity", () => {
     const hostRule = ownerAskHostRuleHosts();
     // Antigravity cannot prompt, so no verification lifts its refusal.
     expect(hostRule.has("antigravity")).toBe(false);
  +  // Cursor has no passing verification run, so its managed-run refusal stays
  +  expect(hostRule.has("cursor")).toBe(false);
     for (const host of ALL_HOSTS) {
       for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
         const expected = expectedOwnerApply(host, mode, hostRule);
         expect(productionTiers(OWNER_APPLY_FORMS, host, mode), `${host} in ${mode}`).toEqual(
           OWNER_APPLY_FORMS.map((command) => ({ command, ...expected })),
         );
       }
     }
  +  // Cursor's managed-run verdict is the hard refusal; its chat verdict stays an ask
  +  expect(classifyShell(OWNER_APPLY_LITERAL, "cursor", guardedCtx(tmp, "managed"))).toMatchObject({
  +    tier: "deny",
  +    table: "hard",
  +  });
  +  expect(classifyShell(OWNER_APPLY_LITERAL, "cursor", guardedCtx(tmp, "chat"))).toMatchObject({
  +    tier: "ask",
  +    id: "decisions-apply-owner",
  +  });
     // the managed-run ask on Claude names the owner-apply row
     const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
       classifyShell: Classify;
     };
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

- Task 9 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the variable form of decisions apply --by=owner gets the same verdict on all five hosts" — taken over from Task 1; recorded `red` after the rewrite

  ```diff
   it(
     "the variable form of decisions apply --by=owner gets the same verdict on all five hosts",
     async () => {
       for (const mode of ["chat", "workflow", "managed"] as GuardContextName[]) {
         const repo = contextRepo(mode);
         for (const [, host] of OWNER_ASK_HOSTS) {
           const literal = await ownerApplyDecision(host, repo, OWNER_APPLY);
           for (const command of OWNER_APPLY_VARIABLE) {
             const variable = await ownerApplyDecision(host, repo, command);
             expect({ mode, host, command, decision: variable }).toEqual({
               mode,
               host,
               command,
               decision: expectedOwnerApply(host, mode),
             });
             expect({ mode, host, command, decision: variable }).toEqual({
               mode,
               host,
               command,
               decision: literal,
             });
           }
         }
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
       // the guard's real managed-run verdict matches the record on every host
       const repo = contextRepo("managed");
       for (const [, host] of OWNER_ASK_HOSTS) {
         for (const command of [OWNER_APPLY, OWNER_APPLY_SPACE]) {
           expect({ host, command, decision: await ownerApplyDecision(host, repo, command) }).toEqual({
             host,
             command,
             decision: OWNER_ASK_DECISION[String(record[host]?.verdict)],
           });
         }
       }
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
  +    for (const row of BARE_OWNER_ASK_ROWS) expect(rows, row).toContain(row);
  +    for (const row of rows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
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
     expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("ask");
     expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
  -  // bkit's own Claude ask rows keep the shape `bkit check` leaves out of the repo's ask rules
  +  // bkit's own Claude ask rows start with a bkit program form, never a bare `*`
     for (const row of rowsOf(claude.ask)) {
  -    expect(row, `own ask row ${row}`).toMatch(
  -      /^Bash\(\*decisions apply (?:\* )?--by[= ]owner(?: \*)?\)$/,
  -    );
  +    expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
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
  -  for (const cmd of OWNER_APPLY_COMMANDS) {
  +  const ownRows = rowsOf(claude.ask);
  +  for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).toContain(row);
  +  for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
  +  // the rows the generator owns are anchored: a path, `cli.js` or bare form asks, `"$B"` is left to the hook
  +  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => !c.startsWith('"$B"'))) {
       expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
     }
  +  expect(
  +    evaluateClaudeBash(claude, '"$B" decisions apply --file=d.md --by=owner --answer=Q1=A'),
  +  ).toBe("allow");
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
  +  for (const row of ownRows) expect(askRows, row).toContain(row);
  +  expect(askRows.filter((row) => row === BARE_OWNER_ASK_ROWS[0])).toHaveLength(1);
  +  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => !c.startsWith('"$B"'))) {
       expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
     }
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
  +    for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).toContain(row);
  +    for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
   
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
       fs.mkdirSync(path.join(tmpDir, ".cursor"), { recursive: true });
       fs.writeFileSync(
         path.join(tmpDir, ".cursor", "cli.json"),
         JSON.stringify({
           permissions: {
             deny: ["Shell(sudo)"],
             ask: [
  -            "Bash(*decisions apply --by=owner)",
  -            "Bash(*decisions apply --by=owner *)",
  -            "Bash(*decisions apply * --by=owner)",
  -            "Bash(*decisions apply * --by=owner *)",
  -            "Bash(*decisions apply --by owner)",
  -            "Bash(*decisions apply --by owner *)",
  -            "Bash(*decisions apply * --by owner)",
  -            "Bash(*decisions apply * --by owner *)",
  +            "Bash(bkit decisions apply --by=owner)",
  +            "Bash(bkit decisions apply --by=owner *)",
  +            "Bash(bkit decisions apply * --by=owner)",
  +            "Bash(bkit decisions apply * --by=owner *)",
  +            "Bash(bkit decisions apply --by owner)",
  +            "Bash(bkit decisions apply --by owner *)",
  +            "Bash(bkit decisions apply * --by owner)",
  +            "Bash(bkit decisions apply * --by owner *)",
  +            "Bash(./node_modules/.bin/bkit decisions apply --by=owner)",
  +            "Bash(./node_modules/.bin/bkit decisions apply * --by owner *)",
  +            'Bash("/repo/node_modules/.bin/bkit" decisions apply --by=owner)',
  +            'Bash("/repo/node_modules/.bin/bkit" decisions apply * --by owner *)',
  +            "Bash(node */dist/cli.js decisions apply --by=owner)",
  +            "Bash(node */dist/cli.js decisions apply * --by owner *)",
  +            "Bash(pnpm exec bkit decisions apply --by=owner)",
  +            "Bash(pnpm exec bkit decisions apply * --by owner *)",
  +            "Bash(cd * && bkit decisions apply --by=owner)",
  +            "Bash(cd * && bkit decisions apply * --by owner *)",
             ],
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
       expect(ownerRows).toEqual(
         expect.arrayContaining([
  -        "Bash(*decisions apply --by=owner)",
  -        "Bash(*decisions apply * --by owner *)",
  +        "Bash(bkit decisions apply --by=owner)",
  +        "Bash(bkit decisions apply * --by owner *)",
         ]),
       );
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
   
       // one --by=owner ask row dropped
       writeConsumer(askRows.filter((row) => row !== ownerRows[0]));
       const oneMissing = detectTier2JsonDrift(tmpDir, relPath);
       expect(oneMissing?.id).toBe("tier2-json-drift");
       expect(oneMissing?.severity).toBe("advisory");
       expect(oneMissing?.detect).toContain("permissions.ask");
   
       // the whole ask list gone
       writeConsumer(undefined);
       const allMissing = detectTier2JsonDrift(tmpDir, relPath);
       expect(allMissing?.id).toBe("tier2-json-drift");
       expect(allMissing?.detect).toContain("permissions.ask");
     });
  ```


## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```
   ✓ scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory 2ms
   ✓ scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it 2ms
   ✓ scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout 5ms
   ✓ scratch › a shell write naming a repo file and a tmp/ file lists only the repo file 3ms
   ✓ scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target 4ms
   ✓ scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict 5ms
   ✓ scratch › isScratchPath from a linked worktree is false for a main-checkout file and for the main checkout's tmp/ 4ms
   ✓ scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict 4ms
   ✓ scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository 3ms
   ✓ scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder 3ms
   ✓ scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict 7ms
   ✓ scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file 4ms
   ✓ shell-lex reads $'...' as one quoted word and does not decode its escapes 2ms
   × decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity 34ms
   ✓ "$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner 67ms
   ✓ an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own 29ms
   ✓ an owner answer chained with a production command in a direct chat is refused, not asked as production alone 14ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity
ReferenceError: Cannot access 'classifyShell' before initialization
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1432:10
    1430|   }
    1431|   // Cursor's managed-run verdict is the hard refusal; its chat verdic…
    1432|   expect(classifyShell(OWNER_APPLY_LITERAL, "cursor", guardedCtx(tmp, …
       |          ^
    1433|     tier: "deny",
    1434|     table: "hard",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 64 passed (65)
   Start at  17:45:35
   Duration  952ms (tests 93%, setup 5%, transform 1%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-hPnZOM/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```
     ✓ refuse-once.json gives its expected verdict on claude in every location, state and context 4330ms
     ✓ refuse-once.json gives its expected verdict on codex in every location, state and context 7142ms
     ✓ refuse-once.json gives its expected verdict on cursor in every location, state and context 7251ms
     ✓ refuse-once.json gives its expected verdict on antigravity in every location, state and context 6830ms
     ✓ refuse-once.json gives its expected verdict on opencode in every location, state and context 12617ms
     ✓ secret.json gives its expected verdict on claude in every location, state and context 5298ms
     ✓ secret.json gives its expected verdict on codex in every location, state and context 6756ms
     ✓ secret.json gives its expected verdict on cursor in every location, state and context 7043ms
     ✓ secret.json gives its expected verdict on antigravity in every location, state and context 6484ms
     ✓ secret.json gives its expected verdict on opencode in every location, state and context 11611ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > the owner-answer ask reason names an owner answer, not a production command
AssertionError: cursor chat: expected 'bkit Cursor guardrails: confirm this …' not to match /production command/i

- Expected:
/production command/i

+ Received:
"bkit Cursor guardrails: confirm this production command (bkit decisions apply --by=owner)."

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:2115:45
    2113|       for (const text of texts) {
    2114|         expect(typeof text, `${host} ${mode} reason`).toBe("string");
    2115|         expect(text, `${host} ${mode}`).not.toMatch(/production comman…
       |                                             ^
    2116|         expect(text, `${host} ${mode}`).not.toContain("Git, CI & Merge…
    2117|         expect(text, `${host} ${mode}`).toMatch(/as the owner/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 109 passed (110)
   Start at  17:45:37
   Duration  210.91s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-68hv7H/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
