Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1290-guard-hooks-refused-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 2 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "a secret-file read is never logged as read" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "the identical .env retry passes guardrails and ReadGuard" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` "plan-mode write under ~/.claude/plans is not held" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "each host exempts only its own plan file" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` "a subagent's first cat .env is held after the parent's hold" | red | passed |
| 4 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "a Codex subagent's read log is separate from its parent's" | passed-accepted | passed |
| 4 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "a Codex subagent gets its own first-edit checklist" | passed-accepted | passed |
| 5 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "a subagent's first cat .env is held after the parent's hold" | missing | passed |
| 7 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "a repeated .env.example read is still flagged on each host" | passed-accepted | passed |
| 8 | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` "other out-of-repo edits are still held once" | passed-accepted | passed |
| 9 | `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` "the parent's identical retry still runs" | passed-accepted | passed |
| 10 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity's swarm plan.json write is not held" | red | passed |
| 12 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "a subagent's first cat .env is held after the parent's hold" | taken-over | passed |
| 13 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold" | red | passed |
| 13 | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` "plan-mode write under ~/.claude/plans is not held when BKIT_GATEGUARD is deny" | red | passed |
| 14 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "a multi-file shell read containing a secret file logs none of its operands" | red | passed |
| 14 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "the identical multi-file cat .env.example .env retry passes guardrails and ReadGuard" | red | passed |
| 15 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "secretFileKind evaluates repeated wildcards and brace alternations within the hook latency budget" | red | passed |
| 15 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "ReadGuard returns promptly on a wildcard-heavy non-secret filename" | red | passed |
| 16 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "secretFileKind classifies uppercase and mixed-case .env names while keeping .env.example non-secret" | red | passed |
| 16 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "ReadGuard skips uppercase .env reads as secret files" | red | passed |
| 17 | `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` "a subagent retry logs session and agent separately in retries.jsonl" | red | passed |
| 18 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity swarm plan.json is exempt when brain is a symlink" | red | passed |
| 19 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity holds another conversation's swarm plan.json and Windows cross-drive plan.json paths" | red | passed |
| 20 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity's swarm plan.json write is not held" | taken-over | passed |
| 21 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold" | taken-over | passed |
| 22 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "secretFileKind stays linear on large brace alternations with unclosed brackets or braces" | red | passed |
| 22 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "ReadGuard returns promptly on a large brace-bracket non-secret filename" | red | passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "mayNameKeyFile classifies uppercase and mixed-case .ssh globs while keeping .ssh/*.pub non-secret" | red | passed |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "read_file on uppercase .SSH glob is hard-denied" | red | passed |
| 24 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny" | red | passed |
| 24 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "ReadGuard returns promptly on a brace-separated unclosed-bracket filename" | red | passed |
| 25 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "mayNameKeyFile matches uppercase and mixed-case .ssh directories case-insensitively" | red | passed |
| 25 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "guardrails hard-denies shell reads of uppercase .ssh wildcards" | red | passed |
| 26 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "GateGuard keeps in-repo checklists and outside-repo holds when os.homedir throws" | red | passed |
| 29 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny" | taken-over | passed |
| 27 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity swarm plan.json is allowed when workspacePaths[0] has no git root" | red | passed |
| 27 | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` "plan-mode write under ~/.claude/plans is not held when cwd has no git root" | red | passed |
| 28 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "mayNameKeyFile classifies POSIX negated bracket classes containing a literal closing bracket" | red | passed |

## Gaps

None.

## Already landed

- Task 4 `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "a Codex subagent's read log is separate from its parent's" — passed at the group's red, and the tests step accepted it: .bkit/core/.codex/hooks/bkit-readguard.cjs already keys the read log by (session_id, agent_id) when present, so it passes before the code step; its header comment is the only stale part; no red is due
- Task 4 `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "a Codex subagent gets its own first-edit checklist" — passed at the group's red, and the tests step accepted it: .bkit/core/.codex/hooks/bkit-gateguard.cjs:90 already uses dedupKey(payload.session_id, payload.agent_id), so it passes before the code step; no red is due
- Task 7 `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "a repeated .env.example read is still flagged on each host" — passed at the group's red, and the tests step accepted it: group 1's ReadGuard skip already covers only env and key files, so example files keep repeat notes (the planned gap was an untested case); no red is due
- Task 8 `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` "other out-of-repo edits are still held once" — passed at the group's red, and the tests step accepted it: editTier in gateguard-engine.js already exempts only ~/.claude/plans; no red is due
- Task 9 `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` "the parent's identical retry still runs" — passed at the group's red, and the tests step accepted it: group 1's per-agent Codex hold key already lets the parent's retry run; no red is due

## Taken over

- Task 12 `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "a subagent's first cat .env is held after the parent's hold" — taken over from Task 5; changed hands and passes after the rewrite: not proven failing, and never a gap
- Task 20 `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity's swarm plan.json write is not held" — taken over from Task 10; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("Antigravity's swarm plan.json write is not held", async () => {
     // The `/swarm` coordinator (App 2.41.3) writes
     // `<app data dir>/brain/<conversation-id>/.system_generated/swarm/plan.json`, where the app data
     // dir is `ANTIGRAVITY_APP_DATA_DIR`. Only that file is exempt; the rest of the app data dir
     // and every other host stay refused once.
     await inEditTierRepo(async () => {
       const appData = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "gg-parity-appdata-")));
       const env = { ANTIGRAVITY_APP_DATA_DIR: appData };
  -    const swarm = path.join(appData, "brain", "conv-1", ".system_generated", "swarm");
  +    const session = newSession();
  +    const swarm = path.join(appData, "brain", session, ".system_generated", "swarm");
       fs.mkdirSync(swarm, { recursive: true });
       const plan = path.join(swarm, "plan.json");
       fs.writeFileSync(plan, "{}\n");
  -    const session = newSession();
       const own = await run("antigravity", { file: plan, session, env });
       expect(own.advisory, "antigravity swarm plan.json").not.toContain(
         "lies outside the repository",
       );
   
       // Another file under the same folder, and one under brain/ elsewhere, is still held.
       const sibling = path.join(swarm, "notes.json");
  -    const elsewhere = path.join(appData, "brain", "conv-1", "other.json");
  +    const elsewhere = path.join(appData, "brain", session, "other.json");
       for (const file of [sibling, elsewhere]) {
         fs.writeFileSync(file, "{}\n");
  -      const held = await run("antigravity", { file, session: newSession(), env });
  +      const held = await run("antigravity", { file, session, env });
         expect(held.blocked, file).toBe(true);
         expect(held.advisory, file).toContain("lies outside the repository");
       }
   
       // No other host exempts it.
       for (const host of HOSTS.filter((h) => h !== "antigravity")) {
         const foreign = await run(host, { file: plan, session: newSession(), env });
         expect(foreign.blocked, `${host}: Antigravity's plan path`).toBe(true);
         expect(foreign.advisory, `${host}: Antigravity's plan path`).toContain(
           "lies outside the repository",
         );
       }
     });
   });
  ```

- Task 21 `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold" — taken over from Task 13; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold", async () => {
     const scratchRoot = path.resolve("tmp");
     fs.mkdirSync(scratchRoot, { recursive: true });
     const appData = fs.realpathSync(fs.mkdtempSync(path.join(scratchRoot, "gg-parity-appdata-")));
     try {
       await inEditTierRepo(async () => {
         const env = { ANTIGRAVITY_APP_DATA_DIR: appData };
  -      const swarm = path.join(appData, "brain", "conv-1", ".system_generated", "swarm");
  +      const session = newSession();
  +      const swarm = path.join(appData, "brain", session, ".system_generated", "swarm");
         fs.mkdirSync(swarm, { recursive: true });
         const plan = path.join(swarm, "plan.json");
         fs.writeFileSync(plan, "{}\n");
  -      const own = await run("antigravity", { file: plan, session: newSession(), env });
  +      const own = await run("antigravity", { file: plan, session, env });
         expect(own.blocked).toBe(false);
         expect(own.advisory).toBe("");
       });
     } finally {
       fs.rmSync(appData, { recursive: true, force: true });
     }
   });
  ```

- Task 29 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny" — taken over from Task 24; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny", () => {
  -  const { secretFileKind, classifyShell } = loadParts(TIER_PARTS, [
  +  const { secretFileKind, classifyShell } = loadParts(FETCH_PARTS, [
       "secretFileKind",
       "classifyShell",
     ]) as {
       secretFileKind: (filePath: string) => string | null;
       classifyShell: Classify;
     };
     const cases: [string, string][] = [
       ["50 KiB unclosed brackets", "{" + "*[,".repeat(17000) + "}"],
       ["50 KiB unclosed braces", "{" + "*{,".repeat(17000) + "}"],
     ];
     for (const [label, crafted] of cases) {
       const start = performance.now();
       expect(secretFileKind(crafted), label).toBeNull();
       expect(performance.now() - start, label).toBeLessThan(100);
     }
   
     fs.mkdirSync(path.join(tmp, ".git"));
     const ctx = { cwd: tmp, root: tmp, dirs: [tmp] };
     const arg = "{" + "*[,".repeat(14000) + "}";
     const verdict = classifyShell(`cat ${arg} && echo x > .claude/settings.json`, "claude", ctx);
     expect(verdict).toMatchObject({ tier: "deny", table: "hard", id: "live-file-write" });
   });
  ```


## Unproven

- Task 5 `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "a subagent's first cat .env is held after the parent's hold" — the tests step left it as `missing`, not red; the owner answers it at the end of the build
