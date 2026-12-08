Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1173-skip-gateguard-checklists-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath is true for a path under the repo-root tmp/, from the root and from a subfolder" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath is true for a path outside the repository" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › BKIT_GATEGUARD=deny does not deny a tmp/ write on any host" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "edit tiers › a write outside the repo is refused once, then runs with no checklist" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › a Codex patch with a tmp/ target and a repo target advises only the repo target" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write naming a repo file and a tmp/ file lists only the repo file" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts" | red | passed |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout" | taken-over | passed |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict" | red | passed |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/" | red | passed |
| 8 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file" | red | passed |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict" | red | passed |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository" | red | passed |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder" | red | passed |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict" | red | passed |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/" | red | passed |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout" | taken-over | passed |
| 10 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath is true for a path outside the repository" | taken-over | passed |
| 10 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist" | red | passed |

## Gaps

None.

## Taken over

- Task 6 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout" — taken over from Task 3; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout", () => {
     const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
       classifyShell: Classify;
     };
     const repo = scratchRepo("scratch-repo");
     fs.mkdirSync(path.join(repo, "tmp"));
  -  const outside = path.join(tmp, "elsewhere", "notes.ts");
  +  const outside = path.join(os.tmpdir(), "bkit-scratch-notes.ts");
     for (const command of ["echo x > tmp/notes.md", `echo x > ${outside}`, "prettier --write tmp/"]) {
       const verdict = classifyShell(command, "claude", checkoutCtx(repo)) as EditVerdict;
       expect({ command, edit: verdict?.tier === "edit" }).toEqual({ command, edit: false });
     }
     // a repo file still gets the edit verdict
     const repoWrite = classifyShell("echo x > src/a.md", "claude", checkoutCtx(repo)) as EditVerdict;
     expect(repoWrite?.tier).toBe("edit");
     // with no checkout found, a tmp/ target keeps its verdict
     const noCheckout = classifyShell(
       "echo x > tmp/notes.md",
       "claude",
       guardedCtx(tmp),
     ) as EditVerdict;
     expect(noCheckout?.tier).toBe("edit");
   });
  ```

- Task 10 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/" — taken over from Task 7; recorded `red` after the rewrite

  ```diff
   it("scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/", () => {
     const isScratchPath = isScratchPathOf();
     const { main, worktree } = linkedWorktree("scratch-main");
     expect(isScratchPath(path.join(main, "src", "a.ts"), worktree)).toBe(false);
  -  expect(isScratchPath(path.join(main, "tmp", "notes.md"), worktree)).toBe(true);
  +  expect(isScratchPath(path.join(main, "tmp", "notes.md"), worktree)).toBe(false);
     expect(isScratchPath(path.join(main, "elsewhere-notes.md"), worktree)).toBe(false);
   });
  ```

- Task 10 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout" — taken over from Task 6; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout", () => {
     const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
       classifyShell: Classify;
     };
     const repo = scratchRepo("scratch-repo");
     fs.mkdirSync(path.join(repo, "tmp"));
  -  const outside = "/opt/bkit-scratch/notes.ts";
  +  const outside = path.join(os.tmpdir(), "bkit-scratch-notes.ts");
     for (const command of ["echo x > tmp/notes.md", `echo x > ${outside}`, "prettier --write tmp/"]) {
       const verdict = classifyShell(command, "claude", checkoutCtx(repo)) as EditVerdict;
       expect({ command, edit: verdict?.tier === "edit" }).toEqual({ command, edit: false });
     }
     // a repo file still gets the edit verdict
     const repoWrite = classifyShell("echo x > src/a.md", "claude", checkoutCtx(repo)) as EditVerdict;
     expect(repoWrite?.tier).toBe("edit");
     // with no checkout found, a tmp/ target keeps its verdict
     const noCheckout = classifyShell(
       "echo x > tmp/notes.md",
       "claude",
       guardedCtx(tmp),
     ) as EditVerdict;
     expect(noCheckout?.tier).toBe("edit");
   });
  ```

- Task 10 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath is true for a path outside the repository" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("scratch › isScratchPath is true for a path outside the repository", () => {
     const isScratchPath = isScratchPathOf();
     const repo = scratchRepo("scratch-repo");
  -  const outside = path.join(tmp, "elsewhere", "notes.md");
  +  const outside = path.join(os.tmpdir(), "bkit-scratch-notes.md");
     expect(isScratchPath(outside, repo)).toBe(true);
  -  expect(isScratchPath("../elsewhere/notes.md", repo)).toBe(true);
  +  expect(isScratchPath(path.relative(repo, outside), repo)).toBe(true);
   });
  ```

