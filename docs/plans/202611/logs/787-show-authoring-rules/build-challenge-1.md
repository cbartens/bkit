Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A checked-out repository whose `package.json` is a FIFO, or a symbolic link to `/dev/zero` or `/dev/stdin`, makes `isBkitRepo` block on any edit under `.bkit/templates/`, so the in-process OpenCode plugins freeze or run out of memory, and on the other hosts `curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ .bkit/templates/notes.md` runs with no fetch hold once the host's hook timeout ends the hook
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:47` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/hooks/gateguard-engine.js:44-47` checks only `fs.existsSync` and then calls an unbounded `fs.readFileSync` with no file-type or size check, and the new `catch` handles a throw, not a read that blocks on a FIFO or never reaches the end of a device; `.bkit/core/.opencode/plugin/bkit-guardrails.js:134` reaches it in the OpenCode process through `composeAdvice` → `shellTargetBlocks` → `prepareAdvice` → `isGateConfig` → `isTemplateCopy` (`gateguard-engine.js:59`); `.bkit/shared/.claude/settings.json:54` sets no hook `timeout`; `docs/security.md:274` says the shell hooks never wait on a FIFO or device, and `docs/security.md:278` says an analysis failure never downgrades a fetch decision; plan § Security & Privacy (Filesystem boundary) and § Edge Cases (never block on a FIFO/device)
  - **DONE WHEN:** `isBkitRepo` reads `package.json` only when it is a regular file of bounded size, with the type checked on the opened descriptor without blocking (for example a non-blocking open, `fstat` regular and a read cap such as 1 MiB). For a FIFO, a device, a directory, a symbolic link to one of these or an oversized file it returns false at once. The fetch-plus-`.bkit/templates/` edit command is then held once with the fetch note on all five hosts, and the OpenCode plugins return promptly.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `keeps the fetch hold when package.json is a FIFO` fails on `advise("curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ .bkit/templates/notes.md", dir)`, where `dir` holds `.bkit/templates/notes.md` and `dir/package.json` was made with `mkfifo`: the hook blocks while opening `package.json`, the 20-second `spawnSync` timeout kills it, and `permission` is undefined instead of `deny` with "outbound fetch"

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** In bkit's own repository, while `package.json` holds merge-conflict markers (or a leading byte-order mark), a first edit of `.bkit/templates/slop-scan.config.json` gets the plain first-edit checklist instead of the quality-gate advisory and is recorded as warned, so that session never shows the human sign-off advisory for the file, even after the conflict is resolved
      **Severity:** LOW · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/gateguard-engine.js:50` · **Goal:** out · **Confidence:** likely · **Evidence:** `.bkit/core/hooks/gateguard-engine.js:48-50` returns false on any parse failure, so `isTemplateCopy` (`:59`) treats bkit's template source as consumer copies, `isGateConfig` is false and `prepareAdvice` (`:261-266`) picks `investigationChecklist`; `firstTouchAdvice` (`:298-301`) records it at once; before this diff the throw made `.bkit/core/.claude/hooks/bkit-gateguard.cjs:90` fail open with nothing recorded, so the next edit after the conflict was resolved still got the advisory; `.bkit/core/.bkit/providers.md:444` says that folder "stays guarded" in bkit's own repo; plan § Breaking Changes & Naming Review records the owner's approval of "`isBkitRepo` returns false on an unreadable, unparseable or non-object `package.json`"
  - **DONE WHEN:** No agent can settle this: the owner approved `isBkitRepo` returning false on an unparseable `package.json`, and any wider change to this guard file needs a new approval. The owner decides whether an unparseable `package.json` whose raw text names `@cbartens/bkit`, or one with a leading byte-order mark (which npm strips), keeps `.bkit/templates/` guarded. Under that decision, a first edit of `.bkit/templates/slop-scan.config.json` in bkit's own repository gets the quality-gate advisory while `package.json` holds conflict markers, and every consumer still gets false.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` `keeps bkit's template gate configs guarded while package.json holds conflict markers` fails on a `write` of `.bkit/templates/slop-scan.config.json` from a temporary directory with no repository above it (`process.chdir`, as the pre-write snapshot case does), whose `package.json` holds conflict markers with `"name": "@cbartens/bkit"` on both sides, returning advice without "quality-gate config"

<!-- bkit:task 2 end -->
