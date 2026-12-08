Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1169-cut-hardening-stops-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 13 `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown" — taken over from Task 9; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown", async () => {
       const report = (message: string) =>
         `<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"><failure message="${message}"/></testcase></testsuite>`;
       const diagnoseCapture = async (f: ReturnType<typeof producerFixture>) =>
         bkit(
           f.cwd,
           "tests",
           "base",
           "--log=evidence/gate.log",
           `--file=${f.status}`,
           "--workflow=build",
           `--out=${f.out}`,
           "--diagnose",
         );
   
       // Same-size rewrite of a sealed report: no hash check, so it reads as recorded.
       const same = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
       const sameGate = await runFailedGate(
         same,
         { reports: { "gate.xml": report("boom") } },
         { log: "evidence/gate.log" },
       );
       const sameXml = sameGate.capture.sealedFiles.find((p) => p.endsWith(".xml"))!;
       expect(sameXml).toBeTruthy();
       const original = fs.readFileSync(sameXml, "utf8");
       const rewritten = original.replace("boom", "bomb");
       expect(rewritten).not.toBe(original);
       expect(Buffer.byteLength(rewritten)).toBe(Buffer.byteLength(original));
       fs.writeFileSync(sameXml, rewritten);
  -    same.setDiagRunner({ callsFile: path.join(same.root, "sync/same-size-calls.jsonl") });
  +    same.setDiagRunner({
  +      callsFile: path.join(same.root, "sync/same-size-calls.jsonl"),
  +      defaultReport:
  +        '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"/></testsuite>',
  +    });
       const asRecorded = await diagnoseCapture(same);
       expect(asRecorded.code, asRecorded.err).toBe(0);
       expect(asRecorded.json.diagnostic.verdict).not.toBe("unknown");
       expect(asRecorded.json.diagnostic).toMatchObject({
         verdict: "PASS",
         sourceStatus: "verified",
         evidenceStatus: "complete",
       });
   
       // A sealed report shorter than the manifest's recorded size is unknown.
       const short = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
       const shortGate = await runFailedGate(
         short,
         { reports: { "gate.xml": report("boom") } },
         { log: "evidence/gate.log" },
       );
       const shortXml = shortGate.capture.sealedFiles.find((p) => p.endsWith(".xml"))!;
       fs.writeFileSync(shortXml, fs.readFileSync(shortXml, "utf8").slice(0, -10));
       short.setDiagRunner({ callsFile: path.join(short.root, "sync/short-calls.jsonl") });
       const cut = await diagnoseCapture(short);
       expect(cut.code, cut.err).toBe(0);
       expect(cut.json.diagnostic).toMatchObject({ verdict: "unknown", evidenceStatus: "unverified" });
     });
  ```

