Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1288-opencode-v2-plugins-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "opencode guardRead handles v2 path key for .env and private keys" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "opencode guardFetch resolves repo allowlist when process.cwd is outside the repo" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "opencode shell workdir takes precedence over the derived project root" | passed-accepted | passed |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "opencode bkit-rules re-arms post-compaction advisory for v2.6.5 compaction events" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "delivers compact advisory once when an existing session state file cannot be overwritten" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks" | red | passed |
| 5 | `.bkit/core/engine/install/write.test.ts` "replaces unedited 6.3.0 and pre-fix dev OpenCode guardrails, gateguard and rules drivers" | red | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "upgraded OpenCode plugins load from a 6.3.0 driver and from an edited driver that imports fileURLToPath" | red | passed |
| 7 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo" | no row | passed |
| 8 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo" | taken-over | passed |
| 9 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "retains each project directory across repeated server and setup initialization" | red | passed |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "retains each project allowlist across repeated server and setup initialization" | red | passed |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "keeps each OpenCode plugin instance's allowlist after another project loads" | red | passed |
| 10 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "keeps protected-file hard denials bound to the original OpenCode plugin instance" | red | passed |

## Gaps

None.

## Already landed

- Task 1 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "opencode shell workdir takes precedence over the derived project root" — passed at the group's red, and the tests step accepted it: current guardrails shell branch already builds hookContext({cwd: workdir}) and keys the hold on the workdir, so the worktree call is allowed today; the test guards against the fix regressing workdir precedence; no red is due

## Taken over

- Task 8 `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo", () => {
       const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gg-opencode-out-")));
       try {
         const repo = path.join(base, "repo");
         const outside = path.join(base, "elsewhere");
         fs.mkdirSync(repo);
         fs.mkdirSync(outside);
         const env = { ...process.env };
         for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
         const init = spawnSync("git", ["init", "-q"], { cwd: repo, env, encoding: "utf-8" });
         expect(init.status).toBe(0);
         // the plugin sits at `<repo>/.opencode/plugin/`, two levels below the repository root
         const pluginFile = path.join(repo, ".opencode", "plugin", "bkit-gateguard.mjs");
         fs.mkdirSync(path.dirname(pluginFile), { recursive: true });
         fs.writeFileSync(
           pluginFile,
           readTemplate(path.resolve(".bkit/core/.opencode/plugin/bkit-gateguard.js")),
         );
         const driver = path.join(base, "driver.mjs");
         fs.writeFileSync(
           driver,
           [
             'import { pathToFileURL } from "node:url";',
             "const [pluginPath, rawCalls] = process.argv.slice(2);",
             "const plugin = (await import(pathToFileURL(pluginPath).href)).default;",
             "const hooks = {};",
             "await plugin.setup({ tool: { hook: async (name, cb) => { hooks[name] = cb; } } });",
             "const out = [];",
             "for (const call of JSON.parse(rawCalls)) {",
             "  try { await hooks['execute.before'](call, {}); }",
             "  catch (err) { out.push({ threw: true, reason: String(err && err.message), advice: '' }); continue; }",
             "  const result = { content: [] };",
             "  await hooks['execute.after']({ ...call, status: 'completed', result }, {});",
             "  out.push({ threw: false, reason: '', advice: result.content.map((p) => p.text).join('') });",
             "}",
             "process.stdout.write(JSON.stringify(out));",
             "",
           ].join("\n"),
         );
         const session = newSession();
         const write = (id: string, file: string) => ({
           tool: "write",
           sessionID: session,
           id,
           input: { path: file, content: "x" },
         });
         const state = path.join(base, "state");
         fs.mkdirSync(state);
  -      const childEnv = { ...env, TMPDIR: state, TMP: state, TEMP: state };
  +      const childEnv: NodeJS.ProcessEnv = { ...env, TMPDIR: state, TMP: state, TEMP: state };
         delete childEnv.BKIT_GATEGUARD;
         const res = spawnSync(
           "node",
           [
             driver,
             pluginFile,
             JSON.stringify([
               write("c1", "tmp/probe.txt"),
               write("c2", "../sibling.txt"),
               write("c3", "../sibling.txt"),
               write("c4", "src/new-file.txt"),
             ]),
           ],
           { cwd: outside, env: childEnv, encoding: "utf-8", timeout: 30_000 },
         );
         expect(res.status, res.stderr).toBe(0);
         const [scratch, held, retry, ordinary] = JSON.parse(res.stdout) as {
           threw: boolean;
           reason: string;
           advice: string;
         }[];
         // the repo's tmp/ folder is scratch: no checklist, no refusal
         expect(scratch).toEqual({ threw: false, reason: "", advice: "" });
         // a path above the repo root is outside the repo: the first call is refused ...
         expect(held.threw).toBe(true);
         expect(held.reason).toContain("outside the repository");
         // ... and the identical retry runs
         expect(retry.threw).toBe(false);
         // an ordinary new file still gets the reuse checklist
         expect(ordinary.threw).toBe(false);
         expect(ordinary.advice).toContain("[bkit GateGuard]");
       } finally {
         fs.rmSync(base, { recursive: true, force: true });
       }
     });
  ```


## Unproven

- Task 7 `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
