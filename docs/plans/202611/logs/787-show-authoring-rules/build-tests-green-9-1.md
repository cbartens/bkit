Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/787-show-authoring-rules-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 30 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "holds an OpenCode shell edit once with its authoring checklist" | red | passed |
| 30 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "acknowledges the checklist an OpenCode fetch-plus-edit hold showed" | red | passed |
| 30 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "keeps rendered classification advice and acknowledgement equivalent" | red | passed |
| 30 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "shell advice › a shell edit from a subfolder acknowledges the file the edit tools name" | red | passed |
| 30 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts" | red | passed |
| 30 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "bounds rendered cold-start time and complete response size" | red | passed |

## Gaps

None.

## Taken over

- Task 30 `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "keeps rendered classification advice and acknowledgement equivalent" — taken over from Task 12; recorded `red` after the rewrite

  ```diff
     it("keeps rendered classification advice and acknowledgement equivalent", async () => {
       const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-"));
       const ws = fs.mkdtempSync(path.join(GENERATED, "ws-"));
       const sentences = new Set<string>();
   
       for (const host of SHELL_HOSTS) {
         const env = { TMPDIR: tmp };
   
         // Exact target: the per-file checklist plus the shared general reminder.
         const session = newSession();
         const exact = runShellHost(host, "sed -i s/a/b/ docs/parity-exact.md", session, ws, env);
         expect(exact.status, host).toBe(0);
         expect(exact.text, host).toContain("edits files through the shell");
         expect(exact.text, host).toContain("parity-exact.md");
         expect(exact.text, host).toContain("First edit to");
         expect(exact.text, host).toContain("Which Sections Apply");
         expect(exact.text, host).toContain(".bkit/authoring.md");
         sentences.add(shellSentence(exact.text));
   
         // Acknowledgement happened because the block was shown: the same target is silent
         // on a shell retry and on the edit tool (antigravity retries pass as a bare allow).
         const retry = runShellHost(host, "sed -i s/a/b/ docs/parity-exact.md", session, ws, env);
         expect(retry.text, host).not.toContain("First edit to");
         const afterEdit = await run(host, {
           file: path.join(ws, "docs", "parity-exact.md"),
           session,
           env,
         });
         expect(afterEdit.advisory, host).not.toContain("First edit to");
   
  -      // Uncertain script effects stay explicit and keep the authoring pointer.
  -      const unknown = runShellHost(host, "python3 gen.py", newSession(), ws, env);
  +      // A script run is not a known writer: silent. A known writer whose target is held in
  +      // a variable stays explicit and keeps the authoring pointer.
  +      expect(runShellHost(host, "python3 gen.py", newSession(), ws, env).text, host).toBe("");
  +      const unknown = runShellHost(host, 'sed -i s/a/b/ "$FILE"', newSession(), ws, env);
         expect(unknown.text, host).toContain("cannot be determined");
         expect(unknown.text, host).toContain(".bkit/authoring.md");
         expect(unknown.text, host).not.toContain("First edit to");
   
         // Clearly read-only commands are excluded.
         const readOnly = runShellHost(host, "cat docs/parity-exact.md", newSession(), ws, env);
         expect(readOnly.text, host).toBe("");
         expect(readOnly.blocked, host).toBe(false);
       }
   
       // The shared reminder sentence is byte-identical across hosts.
       expect(sentences.size).toBe(1);
       expect([...sentences][0]).toContain("edits files through the shell");
   
  -    // Explicit exception: OpenCode registers no shell hook, so a shell edit gets nothing,
  -    // while its edit tool carries the same per-file checklist.
  +    // OpenCode's edit tool carries the same per-file checklist as its shell hook.
       const oc = await run("opencode", { file: "src/parity-oc.ts", session: newSession() });
       expect(oc.advisory).toContain("First edit to");
     });
  ```

- Task 30 `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "bounds rendered cold-start time and complete response size" — taken over from Task 12; recorded `red` after the rewrite

  ```diff
     it("bounds rendered cold-start time and complete response size", async () => {
       // Per-adapter ceiling: min(1 second, a quarter of the host's hook timeout). The shipped
       // hook registrations set no timeout, so the 1-second cap is the binding bound here.
       const BOUND_MS = 1000;
       const chars = (t: string): number => t.length;
       const bytes = (t: string): number => Buffer.byteLength(t, "utf-8");
       const BUDGETS: Record<
         ShellHost,
         { limit: number; unit: string; measure: (t: string) => number }
       > = {
         claude: { limit: 8000, unit: "chars", measure: chars },
         cursor: { limit: 2000, unit: "bytes", measure: bytes },
         codex: { limit: 2000, unit: "bytes", measure: bytes },
         antigravity: { limit: 2000, unit: "bytes", measure: bytes },
  +      // Rendered `opencode-guardrails.mjs`: the hold is the thrown error's message.
  +      opencode: { limit: 8000, unit: "chars", measure: chars },
       };
       const blockedBy: { host: string; blocked: boolean }[] = [];
       const ws = fs.mkdtempSync(path.join(GENERATED, "ws-"));
       const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-"));
   
       // Maximum input: many long multi-byte targets in one command.
       const targets = Array.from({ length: 80 }, (_, i) => `docs/${"é".repeat(60)}-${i}.md`);
       const maximum = `sed -i s/a/b/ ${targets.join(" ")}`;
       // Unavailable source: the state folder and the working directory both cannot be used.
       const missingTmp = path.join(tmp, "does", "not", "exist");
       const evidence: string[] = [];
   
       for (const host of SHELL_HOSTS) {
         const cases: { label: string; result: ShellResult }[] = [
           {
             label: "maximum",
             result: runShellHost(host, maximum, newSession(), ws, { TMPDIR: tmp }),
           },
           {
             label: "unavailable-state",
             result: runShellHost(host, maximum, newSession(), ws, { TMPDIR: missingTmp }),
           },
           {
             label: "unavailable-cwd",
             result: runShellHost(
               host,
               "sed -i s/a/b/ docs/x.md",
               newSession(),
               path.join(ws, "gone"),
               {
                 TMPDIR: tmp,
               },
             ),
           },
         ];
  +      // The maximum input is a known edit, so every host answers with the shell notice
  +      // (an empty response would satisfy the size bound without delivering anything).
  +      expect(cases[0].result.text, `${host}/maximum`).toContain("edits files through the shell");
         for (const { label, result } of cases) {
           const budget = BUDGETS[host];
           const size = budget.measure(result.text);
           evidence.push(
             `${host}/${label} node=${process.version} bound=${BOUND_MS}ms elapsed=${Math.round(result.elapsedMs)}ms size=${size}${budget.unit} bytes=${result.stdoutBytes}`,
           );
           const where = `${host}/${label}`;
           expect(result.elapsedMs, evidence.join("\n")).toBeLessThan(BOUND_MS);
           expect(size, where).toBeLessThanOrEqual(budget.limit);
           // Never a crash, never a block, and only complete blocks (no cut-off checklist).
           expect(result.status, where).toBe(0);
           blockedBy.push({ host, blocked: result.blocked });
           const { started, finished } = completeBlocks(result.text);
           // The shell reminder closes with the same advisory line, so finished may exceed started.
           expect(finished, where).toBeGreaterThanOrEqual(started);
         }
       }
   
  -    // Only Antigravity delivers advice as a one-time deny; no other adapter ever blocks.
  +    // Only Antigravity delivers advice as a one-time permission deny; OpenCode's one-time hold
  +    // is a throw the runner reports as a `deny` decision, not a block. No other adapter blocks.
       expect(
         blockedBy
           .filter((e) => e.blocked)
           .map((e) => e.host)
           .filter((h) => h !== "antigravity"),
       ).toEqual([]);
   
       // The edit-tool adapters answer within the same bound with a bounded complete response.
       const patchTargets = targets.map((t) => `src/${t.slice(5)}`);
       const codexStart = performance.now();
       const codexAdvice = codexPatch(newSession(), patchTargets, tmp);
       const codexMs = performance.now() - codexStart;
       expect(codexMs, `codex patch ${Math.round(codexMs)}ms`).toBeLessThan(BOUND_MS);
       expect(Buffer.byteLength(codexAdvice, "utf-8")).toBeLessThanOrEqual(CODEX_BUDGET_BYTES);
       expect(completeBlocks(codexAdvice).finished).toBe(completeBlocks(codexAdvice).started);
   
       for (const host of ["claude", "cursor", "antigravity"] as Host[]) {
         const started = performance.now();
         const out = await run(host, {
           file: path.join(ws, `${"é".repeat(300)}.ts`),
           session: newSession(),
           env: { TMPDIR: missingTmp },
         });
         const ms = performance.now() - started;
         expect(ms, `${host} edit ${Math.round(ms)}ms`).toBeLessThan(BOUND_MS);
         expect(BUDGETS[host as ShellHost].measure(out.advisory), host).toBeLessThanOrEqual(
           BUDGETS[host as ShellHost].limit,
         );
         expect(completeBlocks(out.advisory).finished, host).toBe(
           completeBlocks(out.advisory).started,
         );
       }
     });
  ```

