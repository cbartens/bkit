Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1188-engine-enforce-manager-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 34 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 34 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation" — taken over from Task 4; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation", () => {
  -    // Case 1: exit 8 handoff preserves lock, session dir, status.jsonl, and error/stderr files byte-for-byte.
  +    const home = os.homedir();
  +    const errToken = "synth-handoff-token-1234567890";
  +    const stderrToken = "synth-handoff-stderr-67890";
  +
  +    // Case 1: exit 8 handoff scrubs error/stderr files in place while preserving lock, session dir, and status.jsonl byte-for-byte.
       const cwd8 = repo();
       expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: cwd8 }).status).toBe(0);
       write(
         cwd8,
         "package.json",
         JSON.stringify({
           name: "handoff-fixture",
           private: true,
           bkit: {
             tracker: { default: "none" },
             workflows: { build: { escalate: { ask: true, maxEscalate: 2 } } },
           },
         }),
       );
       const common8 = spawnSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
         cwd: cwd8,
         encoding: "utf-8",
       }).stdout.trim();
       const sessionDir8 = path.join(common8, "bkit-outbox", "sessions", "20261215T000000Z-aaaa1111");
       fs.mkdirSync(sessionDir8, { recursive: true });
       fs.writeFileSync(path.join(sessionDir8, "marker"), "keep-session\n");
   
       const start8 = invokeCli(cwd8, [
         "workflows",
         "start",
         "--workflow=build",
         `--fid=${FID}`,
         `--month=${MONTH}`,
         `--session-dir=${sessionDir8}`,
       ]);
       expect(start8.code, start8.err).toBe(0);
       const lock8 = JSON.parse(start8.out).lock as { token: string; path: string };
   
       const manageMarker8 = path.join(common8, "bkit-outbox", "manage", "run-1", "active");
       fs.mkdirSync(path.dirname(manageMarker8), { recursive: true });
       fs.writeFileSync(manageMarker8, "active\n");
   
       const errFile8 = path.join(cwd8, LOG, "build-error.md");
       const stderrFile8 = path.join(cwd8, LOG, "build-stderr.md");
  -    const errBytes = "secret-token=ghp_1234567890abcdef1234567890abcdef1234\nraw error\n";
  -    const stderrBytes = "raw stderr line\n";
  -    fs.writeFileSync(errFile8, errBytes);
  -    fs.writeFileSync(stderrFile8, stderrBytes);
  +    fs.writeFileSync(
  +      errFile8,
  +      `Authorization: Bearer ${errToken}\nfailed at ${cwd8}/src/fail.ts and ${home}/secret.txt\nraw error\n`,
  +    );
  +    fs.writeFileSync(
  +      stderrFile8,
  +      `access_token=${stderrToken}\nat ${cwd8}/src/err.ts\nraw stderr line\n`,
  +    );
       const statusBefore8 = fs.readFileSync(path.join(cwd8, STATUS));
       const lockBefore8 = fs.readFileSync(lock8.path);
   
       const fail8 = invokeCli(cwd8, [
         "workflows",
         "fail",
         "--workflow=build",
         `--fid=${FID}`,
         `--month=${MONTH}`,
         `--token=${lock8.token}`,
         `--session-dir=${sessionDir8}`,
         `--error-file=${errFile8}`,
         `--stderr-file=${stderrFile8}`,
         "--next-step=/bkit-debug 864",
       ]);
       expect(fail8.code, fail8.err).toBe(8);
       expect(JSON.parse(fail8.out)).toMatchObject({ handoff: "manager" });
       expect(fs.existsSync(lock8.path)).toBe(true);
       expect(fs.readFileSync(lock8.path).equals(lockBefore8)).toBe(true);
       expect(fs.existsSync(path.join(sessionDir8, "marker"))).toBe(true);
       expect(fs.readFileSync(path.join(cwd8, STATUS)).equals(statusBefore8)).toBe(true);
  -    expect(fs.readFileSync(errFile8, "utf-8")).toBe(errBytes);
  -    expect(fs.readFileSync(stderrFile8, "utf-8")).toBe(stderrBytes);
  +    const scrubbedErr8 = fs.readFileSync(errFile8, "utf-8");
  +    const scrubbedStderr8 = fs.readFileSync(stderrFile8, "utf-8");
  +    expect(scrubbedErr8).not.toContain(errToken);
  +    expect(scrubbedErr8).not.toContain(cwd8);
  +    expect(scrubbedErr8).not.toContain(home);
  +    expect(scrubbedErr8).toContain("<redacted>");
  +    expect(scrubbedErr8).toContain("src/fail.ts");
  +    expect(scrubbedErr8).toContain("~/secret.txt");
  +    expect(scrubbedErr8).toContain("raw error");
  +    expect(scrubbedStderr8).not.toContain(stderrToken);
  +    expect(scrubbedStderr8).not.toContain(cwd8);
  +    expect(scrubbedStderr8).toContain("<redacted>");
  +    expect(scrubbedStderr8).toContain("src/err.ts");
  +    expect(scrubbedStderr8).toContain("raw stderr line");
   
  -    // Case 2: exit 17 missing escalate setting also preserves lock, session dir, status.jsonl, and error/stderr bytes.
  +    // Case 2: exit 17 missing escalate setting also scrubs error/stderr files in place while preserving lock, session dir, and status.jsonl byte-for-byte.
       const cwd17 = repo();
       expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: cwd17 }).status).toBe(0);
       const common17 = spawnSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
         cwd: cwd17,
         encoding: "utf-8",
       }).stdout.trim();
       const sessionDir17 = path.join(
         common17,
         "bkit-outbox",
         "sessions",
         "20261215T000001Z-bbbb2222",
       );
       fs.mkdirSync(sessionDir17, { recursive: true });
       fs.writeFileSync(path.join(sessionDir17, "marker"), "keep-session\n");
   
       const start17 = invokeCli(cwd17, [
         "workflows",
         "start",
         "--workflow=build",
         `--fid=${FID}`,
         `--month=${MONTH}`,
         `--session-dir=${sessionDir17}`,
       ]);
       expect(start17.code, start17.err).toBe(0);
       const lock17 = JSON.parse(start17.out).lock as { token: string; path: string };
   
       const manageMarker17 = path.join(common17, "bkit-outbox", "manage", "run-2", "active");
       fs.mkdirSync(path.dirname(manageMarker17), { recursive: true });
       fs.writeFileSync(manageMarker17, "active\n");
   
       const errFile17 = path.join(cwd17, LOG, "build-error.md");
       const stderrFile17 = path.join(cwd17, LOG, "build-stderr.md");
  -    fs.writeFileSync(errFile17, errBytes);
  -    fs.writeFileSync(stderrFile17, stderrBytes);
  +    fs.writeFileSync(
  +      errFile17,
  +      `Authorization: Bearer ${errToken}\nfailed at ${cwd17}/src/fail.ts and ${home}/secret.txt\nraw error\n`,
  +    );
  +    fs.writeFileSync(
  +      stderrFile17,
  +      `access_token=${stderrToken}\nat ${cwd17}/src/err.ts\nraw stderr line\n`,
  +    );
       const statusBefore17 = fs.readFileSync(path.join(cwd17, STATUS));
       const lockBefore17 = fs.readFileSync(lock17.path);
   
       const fail17 = invokeCli(cwd17, [
         "workflows",
         "fail",
         "--workflow=build",
         `--fid=${FID}`,
         `--month=${MONTH}`,
         `--token=${lock17.token}`,
         `--session-dir=${sessionDir17}`,
         `--error-file=${errFile17}`,
         `--stderr-file=${stderrFile17}`,
         "--next-step=/bkit-debug 864",
       ]);
       expect(fail17.code, fail17.err).toBe(17);
       expect(fs.existsSync(lock17.path)).toBe(true);
       expect(fs.readFileSync(lock17.path).equals(lockBefore17)).toBe(true);
       expect(fs.existsSync(path.join(sessionDir17, "marker"))).toBe(true);
       expect(fs.readFileSync(path.join(cwd17, STATUS)).equals(statusBefore17)).toBe(true);
  -    expect(fs.readFileSync(errFile17, "utf-8")).toBe(errBytes);
  -    expect(fs.readFileSync(stderrFile17, "utf-8")).toBe(stderrBytes);
  +    const scrubbedErr17 = fs.readFileSync(errFile17, "utf-8");
  +    const scrubbedStderr17 = fs.readFileSync(stderrFile17, "utf-8");
  +    expect(scrubbedErr17).not.toContain(errToken);
  +    expect(scrubbedErr17).not.toContain(cwd17);
  +    expect(scrubbedErr17).not.toContain(home);
  +    expect(scrubbedErr17).toContain("<redacted>");
  +    expect(scrubbedErr17).toContain("src/fail.ts");
  +    expect(scrubbedErr17).toContain("~/secret.txt");
  +    expect(scrubbedErr17).toContain("raw error");
  +    expect(scrubbedStderr17).not.toContain(stderrToken);
  +    expect(scrubbedStderr17).not.toContain(cwd17);
  +    expect(scrubbedStderr17).toContain("<redacted>");
  +    expect(scrubbedStderr17).toContain("src/err.ts");
  +    expect(scrubbedStderr17).toContain("raw stderr line");
     });
  ```

