Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 28 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "preserves sibling file replay results when another file in the same preFixSha batch times out" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 28 `.bkit/core/engine/commands/workflow/tests-base.test.ts` "preserves sibling file replay results when another file in the same preFixSha batch times out" — taken over from Task 22; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("preserves sibling file replay results when another file in the same preFixSha batch times out", async () => {
       const runner = [
         "#!/bin/sh",
         'if [ "$1" = "install" ]; then exit 0; fi',
         'if [ "$1" = "bkit:test:file" ]; then',
         '  if [ "$2" = "tests/slow.test.ts" ]; then',
         "    sleep 5",
         "    exit 0",
         "  fi",
         '  printf "<testsuite><testcase name=\\"fast case\\"><failure message=\\"pre-fix boom\\"/></testcase></testsuite>" > "$BKIT_TEST_REPORT"',
         "  exit 1",
         "fi",
         "exit 0",
       ].join("\n");
       const { root, bin, git } = mkRepo(
         {
           scripts: { "bkit:test:file": "sh" },
           bkit: { testing: { maxLoadPerCore: 0 } },
         },
         runner,
       );
       fs.mkdirSync(path.join(root, "tests"), { recursive: true });
       fs.writeFileSync(path.join(root, "tests/slow.test.ts"), 'it("slow case", () => {});\n');
       fs.writeFileSync(path.join(root, "tests/fast.test.ts"), 'it("fast case", () => {});\n');
       git("add", "package.json", "tests/slow.test.ts", "tests/fast.test.ts");
       git("commit", "-qm", "pre-fix-batch");
       const preFixSha = git("rev-parse", "HEAD");
   
       const result = await proveAtParent({
         top: root,
         sha: preFixSha,
         files: ["tests/slow.test.ts", "tests/fast.test.ts"],
         overlayFrom: root,
         logDir: path.join(root, ".logs"),
         testTimeoutMs: 250,
         baseEnv: { ...process.env, PATH: `${bin}:${String(process.env.PATH)}` },
       });
   
       expect(result.ok).toBe(true);
       expect(result.files.get("tests/slow.test.ts")?.timedOut).toBe(true);
       const fast = result.files.get("tests/fast.test.ts");
       expect(fast).toBeDefined();
       expect(fast?.timedOut).toBe(false);
       expect(fast?.exitCode).toBe(1);
       expect(fast?.cases).toEqual([
  -      expect.objectContaining({ name: "fast case", passed: false, message: "pre-fix boom" }),
  +      expect.objectContaining({ name: "fast case", state: "failure", message: "pre-fix boom" }),
       ]);
     });
  ```

