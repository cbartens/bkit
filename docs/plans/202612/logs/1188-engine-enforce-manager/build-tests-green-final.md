Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1188-engine-enforce-manager-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/shared/settings.test.ts` "readEscalateSetting returns ok with ask and maxEscalate when configured" | red | passed |
| 1 | `.bkit/core/engine/shared/settings.test.ts` "readEscalateSetting fails loudly with no fallback default when missing or invalid" | red | passed |
| 1 | `.bkit/core/engine/shared/settings.test.ts` "readEscalateSetting accepts maxEscalate 0 to disable episodes" | red | passed |
| 1 | `.bkit/core/engine/install/modules/core.integration.test.ts` "seeds bkit.workflows.<workflow>.escalate for all five workflows while preserving existing values" | red | passed |
| 2 | `.bkit/core/engine/checks/before/repo.test.ts` "detectInvalidEscalateSettings flags invalid escalate ask or maxEscalate values" | red | passed |
| 2 | `.bkit/core/engine/checks/before/index.test.ts` "runPreflight emits bkit-escalate-settings-invalid when escalate setting is invalid" | red | passed |
| 3 | `.bkit/core/engine/ledgers/status.test.ts` "managerUnstickEpisodes groups multiple directed-fix commits by episode, ignores owner rows, and throws in strict mode on missing episode" | red | passed |
| 3 | `.bkit/core/engine/ledgers/status.test.ts` "managerUnstickEpisodes captures first effortBefore/modelBefore, last effortAfter/modelAfter, and string or array files across commits" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate exits 0 while distinct manager episodes remain under maxEscalate" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate scopes episodes by active run, prefers frozen limits over later package.json edits, and exits 3 on missing episode" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate exits 1 at cap with ask-owner question and grantCommand when ask is true" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate exits 1 with route fail when ask is false or headless" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate exits 5 loudly when maxEscalate setting is missing from package.json" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters grant for escalate enforces owner-only escalate pause order on build and non-build workflows and raises maxEscalate 0 by 1" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail stops with handoff owner and question at cap when ask is true" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail enters Failure Path when manager declined or cap used up with ask false" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail exits 17 loudly in managed run when escalate setting is missing" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "recognizes escalate owner-pause reason across all five phase workflows" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/summary.test.ts` "renders Manager Unsticks section with episode count, effort/model before and after, files, and why, and omits it when none exist" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/summary.test.ts` "groups multi-commit episodes once and excludes owner-directed fixes from Manager Unsticks" | red | passed |
| 7 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validates outcome.unsticks totals and rejects mismatched episode or commit row counts" | red | passed |
| 7 | `.bkit/core/engine/ledgers/telemetry.test.ts` "workflowTelemetry includes manager unstick count when outcome carries unsticks" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome" | red | passed |
| 8 | `.bkit/core/engine/commands/analysis.test.ts` "computeUnstickStats aggregates episodes, runs, rows, and effort/model transitions" | red | passed |
| 8 | `.bkit/core/engine/commands/analysis.test.ts` "computeUnstickStats ignores outcomes without unsticks and keeps workflow and utility apart" | red | passed |
| 8 | `.bkit/core/engine/commands/stats.test.ts` "renderStatsMarkdown renders Manager unsticks table with effort and model before and after and omits it when zero episodes recorded" | red | passed |
| 10 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "committed workflows ceiling matches origin/dev 56717 without an owner-approved interactive update" | no row | not passed |
| 11 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters grant for escalate rejects non-escalate pause answers after a prior grant or intervening pause and honors timestamp order" | red | passed |
| 12 | `.bkit/core/engine/ledgers/status.test.ts` "managerUnstickEpisodes preserves numeric episode and all-digit commit values written via status row and tracks row counts" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate counts manager directed-fix rows appended via bkit status row with numeric episode" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters grant for escalate refuses non-escalate owner-pause answers after a prior escalate pause or grant" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate shell-quotes --file in grantCommand against spaces and shell metacharacters" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail rejects path-traversal --fid before resolving worktree or escalate settings" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories" | red | passed |
| 18 | `.bkit/core/engine/commands/analysis.test.ts` "computeUnstickStats skips null, non-array list, missing string fields, and non-finite unsticks payloads without throwing or poisoning totals" | red | passed |
| 19 | `.bkit/core/engine/shared/settings.test.ts` "invalidEscalateSettings flags partial escalate blocks missing ask or maxEscalate" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate quotes status file paths containing spaces and metacharacters in grantCommand" | passed-accepted | passed |
| 21 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Failure Path owner escalate allow stops and hands back to manager and workflows fail declares exit 3" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate emits checkout-relative --file path in grantCommand and question when status file is inside the checkout" | red | passed |
| 23 | `.bkit/core/engine/commands/lib.test.ts` "isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs" | passed-accepted | passed |
| 24 | `.bkit/core/engine/commands/analysis.test.ts` "computeUnstickStats skips malformed unsticks blocks without crashing runAnalysis" | passed-accepted | passed |
| 25 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree" | red | passed |
| 26 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree" | red | passed |
| 26 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate emits a cwd-relative --file path in grantCommand that succeeds when run from a checkout subdirectory" | red | passed |
| 27 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/status.test.ts` "refuses engine-only allowance-granted row type via status row" | red | passed |
| 29 | `.bkit/core/engine/ledgers/status.test.ts` "activeRunStatusRows and managerUnstickEpisodes keep chronological order across rows lacking or carrying unparseable timestamps" | red | passed |
| 29 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters grant for escalate rejects out-of-order owner-answer even when a row without at sits between pause and answer" | red | passed |
| 30 | `.bkit/core/engine/ledgers/status.test.ts` "activeRunStatusRows excludes prior-run rows that share the exact whole-second timestamp of a later workflow-started" | red | passed |
| 30 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters grant for escalate refuses a stale escalate owner-answer once a later non-escalate owner-pause has occurred" | red | passed |
| 32 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate keeps --file relative without leaking checkout root across linked worktrees" | passed-accepted | passed |
| 32 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout" | passed-accepted | passed |
| 33 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters grant for escalate rejects grants after workflow-failed or after a later non-escalate owner-pause" | red | passed |
| 34 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation" | taken-over | passed |
| 35 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds" | taken-over | passed |

## Gaps

- Task 10 `not-green` — the named test "committed workflows ceiling matches origin/dev 56717 without an owner-approved interactive update" did not run; the report holds "bkit-text-ceiling check > fails above the ceiling and names total, ceiling, grown files and the update command", "bkit-text-ceiling check > passes when a total equals its ceiling", "bkit-text-ceiling check > fails below the ceiling and names the lower command", "bkit-text-ceiling check > names only the files that grew since the record's last commit", "bkit-text-ceiling check > check in a shallow clone names the largest files when the record commit is the shallow boundary", … — Fixable: true — log: TASK 10: `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `committed workflows ceiling matches origin/dev 56717 without an owner-approved interactive update` — not-green — Fixable: true

## Already landed

- Task 20 `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate quotes status file paths containing spaces and metacharacters in grantCommand" — passed at the group's red, and the tests step accepted it: checkEscalateCap already POSIX-single-quotes o.file via posixSingleQuote at .bkit/core/engine/commands/workflow/counters.ts:357 (landed in Task 14); no red is due
- Task 23 `.bkit/core/engine/commands/lib.test.ts` "isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs" — passed at the group's red, and the tests step accepted it: isManagedRun already handles symlinked run dirs, ENOENT/ENOTDIR, and fail-closed EACCES/ELOOP at .bkit/core/engine/commands/lib.ts:1207-1231 (landed in Task 17); no red is due
- Task 24 `.bkit/core/engine/commands/analysis.test.ts` "computeUnstickStats skips malformed unsticks blocks without crashing runAnalysis" — passed at the group's red, and the tests step accepted it: computeUnstickStats already validates r.unsticks and list items at runtime at .bkit/core/engine/commands/analysis.ts:698-756 (landed in Task 18); no red is due
- Task 32 `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate keeps --file relative without leaking checkout root across linked worktrees" — passed at the group's red, and the tests step accepted it: Group 6 Task 26 already updated `grantCommandFilePath` in `.bkit/core/engine/commands/workflow/counters.ts:261-291` to check `mainCheckout` containment and emit a cwd-relative POSIX `--file` path across linked worktrees.; no red is due
- Task 32 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout" — passed at the group's red, and the tests step accepted it: Group 6 Task 26 already updated `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts:630-635` to pass `displayCwd: ctx.cwd` and `grantCommandFilePath` in `.bkit/core/engine/commands/workflow/counters.ts:261-291` to format `--file` relative to `displayCwd` without leaking the checkout root.; no red is due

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

- Task 35 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds" — taken over from Task 30; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds", async () => {
       // 1. Positive timezone offset in Run 1 (11:00+02:00 = 09:00Z) must not beat Run 2 (10:00Z).
       const cwdOffset = closable("build");
       const baseOffset = git(cwdOffset, "rev-parse", "HEAD~1");
       const statusOffset = path.join(cwdOffset, `${REL}/status.jsonl`);
       write(
         cwdOffset,
         `${REL}/status.jsonl`,
         jsonl([
           {
             type: "workflow-started",
             workflow: "build",
             at: "2026-12-08T11:00:00+02:00",
             parentSha: baseOffset,
           },
           {
             type: "directed-fix",
             workflow: "build",
             at: "2026-12-08T09:30:00Z",
             by: "manager",
             words: 40,
             episode: "ep-run1-offset",
             step: "build-group-gate",
             attempt: 1,
             why: "run 1 unstick",
             commit: "1111111",
             files: ["src/run1.ts"],
             fix: "run 1 fix",
             resume: "build-group-gate",
             effortBefore: "medium",
             effortAfter: "high",
             modelBefore: "claude-opus-4-7",
             modelAfter: "claude-opus-4-7",
             redTest: "src/run1.test.ts",
           },
           { type: "workflow-failed", workflow: "build", at: "2026-12-08T09:45:00Z" },
           {
             type: "workflow-started",
             workflow: "build",
             at: "2026-12-08T10:00:00Z",
             parentSha: baseOffset,
           },
           {
             type: "directed-fix",
             workflow: "build",
             at: "2026-12-08T10:05:00Z",
             by: "manager",
             words: 45,
             episode: "ep-run2-utc",
             step: "build-group-gate",
             attempt: 1,
             why: "run 2 unstick",
             commit: "2222222",
             files: ["src/run2.ts"],
             fix: "run 2 fix",
             resume: "build-group-gate",
             effortBefore: "medium",
             effortAfter: "high",
             modelBefore: "claude-opus-4-7",
             modelAfter: "claude-opus-4-7",
             redTest: "src/run2.test.ts",
           },
         ]),
       );
   
       const sumOffset = await run(cwdOffset, [
         "workflows",
         "summary",
         "--workflow=build",
         `--file=${statusOffset}`,
       ]);
       expect(sumOffset.code, sumOffset.err).toBe(0);
       const mdOffset = fs.readFileSync(path.join(cwdOffset, sumOffset.json.file as string), "utf-8");
       expect(mdOffset).toContain("## Manager Unsticks");
       const sectionOffset = mdOffset.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
       expect(sectionOffset).toContain("Episodes: 1 (1 commit row).");
       expect(sectionOffset).toContain("`ep-run2-utc`");
       expect(sectionOffset).not.toContain("`ep-run1-offset`");
   
       const closeOffset = await run(cwdOffset, wf("close", "build"));
       expect(closeOffset.code, closeOffset.err).toBe(0);
       const outcomeOffset = writtenOutcome(cwdOffset);
       expect(validate(outcomeOffset)).toEqual({ ok: true });
       expect(outcomeOffset?.unsticks).toEqual({
         episodes: 1,
         rows: 1,
         list: [
           {
             episode: "ep-run2-utc",
             commits: 1,
             effortBefore: "medium",
             effortAfter: "high",
             modelBefore: "claude-opus-4-7",
             modelAfter: "claude-opus-4-7",
           },
         ],
       });
   
       // 2. Whole-second Run 1 (10:00:00Z) must not beat later fractional-second Run 2 (10:00:00.500Z).
       const cwdFrac = closable("build");
       const baseFrac = git(cwdFrac, "rev-parse", "HEAD~1");
       const statusFrac = path.join(cwdFrac, `${REL}/status.jsonl`);
       write(
         cwdFrac,
         `${REL}/status.jsonl`,
         jsonl([
           {
             type: "workflow-started",
             workflow: "build",
             at: "2026-12-08T10:00:00Z",
             parentSha: baseFrac,
           },
           {
             type: "directed-fix",
             workflow: "build",
             at: "2026-12-08T10:00:00.100Z",
             by: "manager",
             words: 40,
             episode: "ep-run1-whole",
             step: "build-group-gate",
             attempt: 1,
             why: "run 1 unstick",
             commit: "3333333",
             files: ["src/whole.ts"],
             fix: "whole fix",
             resume: "build-group-gate",
             effortBefore: "medium",
             effortAfter: "high",
             modelBefore: "claude-opus-4-7",
             modelAfter: "claude-opus-4-7",
             redTest: "src/whole.test.ts",
           },
           { type: "workflow-failed", workflow: "build", at: "2026-12-08T10:00:00.200Z" },
           {
             type: "workflow-started",
             workflow: "build",
             at: "2026-12-08T10:00:00.500Z",
             parentSha: baseFrac,
           },
           {
             type: "directed-fix",
             workflow: "build",
             at: "2026-12-08T10:00:01Z",
             by: "manager",
             words: 45,
             episode: "ep-run2-frac",
             step: "build-group-gate",
             attempt: 1,
             why: "run 2 unstick",
             commit: "4444444",
             files: ["src/frac.ts"],
             fix: "frac fix",
             resume: "build-group-gate",
             effortBefore: "medium",
             effortAfter: "high",
             modelBefore: "claude-opus-4-7",
             modelAfter: "claude-opus-4-7",
             redTest: "src/frac.test.ts",
           },
         ]),
       );
   
       const sumFrac = await run(cwdFrac, [
         "workflows",
         "summary",
         "--workflow=build",
         `--file=${statusFrac}`,
       ]);
       expect(sumFrac.code, sumFrac.err).toBe(0);
       const mdFrac = fs.readFileSync(path.join(cwdFrac, sumFrac.json.file as string), "utf-8");
       const sectionFrac = mdFrac.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
       expect(sectionFrac).toContain("Episodes: 1 (1 commit row).");
       expect(sectionFrac).toContain("`ep-run2-frac`");
       expect(sectionFrac).not.toContain("`ep-run1-whole`");
   
       const closeFrac = await run(cwdFrac, wf("close", "build"));
       expect(closeFrac.code, closeFrac.err).toBe(0);
       const outcomeFrac = writtenOutcome(cwdFrac);
       expect(validate(outcomeFrac)).toEqual({ ok: true });
  -    expect(outcomeFrac?.unsticks?.list.map((e: { episode: string }) => e.episode)).toEqual([
  -      "ep-run2-frac",
  -    ]);
  +    const unsticksFrac = outcomeFrac?.unsticks as { list: Array<{ episode: string }> } | undefined;
  +    expect(unsticksFrac?.list.map((e) => e.episode)).toEqual(["ep-run2-frac"]);
     });
  ```


## Unproven

- Task 10 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "committed workflows ceiling matches origin/dev 56717 without an owner-approved interactive update" — no tests step recorded a red for it (`bkit tests red --group=3`); the owner answers it at the end of the build

## Runner output — `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`

```
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses git am -3 of a raise patch that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (58 tests) 10664ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 481ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 474ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 411ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 428ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 400ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 455ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 438ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 457ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 388ms
     ✓ lower refuses while a text file is still unmerged 349ms
     ✓ check and update on a record in a merge conflict name the lower command 348ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 392ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 414ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 370ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 377ms
     ✓ lower refuses a cherry-pick of a raise that already landed 387ms
     ✓ lower refuses a revert run while a rebase is paused 410ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 412ms
     ✓ lower refuses git am -3 of a raise patch that already landed 420ms

 Test Files  1 passed (1)
      Tests  58 passed (58)
   Start at  03:21:00
   Duration  10.76s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-mhJXvj/junit.xml
```
