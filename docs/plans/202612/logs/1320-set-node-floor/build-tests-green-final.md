Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1320-set-node-floor-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/repo/package-json.test.ts` "the Node floor excludes the worker crash and pnpm enforces it" | red | passed |
| 1 | `.bkit/core/engine/install/cloud-env.test.ts` "pins a Node version that satisfies the full package.json engines.node floor" | red | passed |
| 3 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "the Cursor install command runs pnpm on the pinned Node when another Node comes first on PATH" | red | passed |
| 4 | `.bkit/core/engine/audits/repo/package-json.test.ts` "the Node floor excludes the worker crash and pnpm enforces it" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 4 `.bkit/core/engine/audits/repo/package-json.test.ts` "the Node floor excludes the worker crash and pnpm enforces it" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("the Node floor excludes the worker crash and pnpm enforces it", () => {
       const nvmrc = fs.readFileSync(path.resolve(".nvmrc"), "utf-8").trim();
       const workspace = parseYaml(fs.readFileSync(path.resolve("pnpm-workspace.yaml"), "utf-8")) as {
         engineStrict?: boolean;
       };
       expect(pkg.engines?.node).toBe(">=24.22.0");
  -    expect(nvmrc).toBe("24.22.0");
  +    // compareSemver returns null for a major-only or non-version pin, which fails too.
  +    const minimum = String(pkg.engines?.node).replace(/^>=/, "");
  +    expect([0, 1], `.nvmrc ${nvmrc} against the ${minimum} floor`).toContain(
  +      compareSemver(nvmrc, minimum),
  +    );
       expect(workspace.engineStrict).toBe(true);
     });
  ```

