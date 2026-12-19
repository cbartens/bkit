Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A checkout whose `sub/package.json` is a named pipe, or a committed symlink to a device such as `/dev/zero` or `/dev/tty`, makes `curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ sub/.bkit/templates/notes.md` hang the guardrails hook inside `isBkitRepo`, so no off-list fetch hold arrives and the in-process OpenCode plugin never returns
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:47` · **Goal:** in · **Confidence:** proven · **Evidence:** The new `try`/`catch` in `isBkitRepo` catches only a throw. `fs.existsSync` follows the path, and then a blocking `fs.readFileSync(pkg, "utf-8")` runs with no type check, no non-blocking open and no size bound (`.bkit/core/hooks/gateguard-engine.js:44-47`). The path is `<dir>/package.json`, where `<dir>` comes from the shell target text (`isTemplateCopy`, `:55-60`). Any non-scratch target with a `/.bkit/templates/` segment reaches it: `prepareAdvice` → `isGateConfig` → `isTemplateCopy` (`:253`, `:261`, `:63`). The per-target `try` in `shellTargetBlocks` (`:379-385`) cannot help, because a blocked read never throws. `composeAdvice` runs this before any fetch verdict is returned (`.bkit/core/hooks/guardrails-advice.js:79-82`, `.bkit/core/.opencode/plugin/bkit-guardrails.js:134`). Scratch probe with a FIFO `package.json` in a scratch repository that holds `.git`, `.bkit/allowlist.json` and `.bkit/templates/notes.md`: the rendered `.cursor/hooks/bkit-guardrails.cjs` printed nothing and was killed by `timeout 10`. With a valid `package.json` it denied with "outbound fetch" in under 1 s, and a non-template target was also denied in 1 s. The rendered `.opencode/plugin/bkit-guardrails.js`, called through its 1.x `tool.execute.before` hook, held the command in 1 s with a valid `package.json` but never returned with the FIFO (killed at 10 s). OpenCode runs this plugin inside its server process with no hook timeout. The device-symlink variant, which git can commit, is based on reading the code only. This contradicts `docs/security.md:274` ("does not … wait on a FIFO or device"), `docs/security.md:278` and the plan's Security & Privacy filesystem-boundary and enforcement bullets. It also leaves the TASK 33 DONE WHEN ("an unreadable … `package.json`", fetch hold kept on all five hosts) unmet for this input. · **Prior:** C1-4
  - **DONE WHEN:** `isBkitRepo` opens `package.json` without blocking (`O_RDONLY | O_NONBLOCK`), the way `.bkit/core/hooks/session-rules-advisory.js:79-89` already opens its state file. It checks on the descriptor that the file is a regular file and reads at most a fixed bound, such as the 64 KiB plus one byte that `docs/security.md:275` names. It returns false for a FIFO, a device, an oversized file or an unreadable file. On all five hosts, the fetch-plus-`.bkit/templates/` command is then held once with the fetch note and the shell-edit notice in normal hook time, and the OpenCode plugin returns. The change stays inside the owner's TASK 32 / TASK 33 approval (`isBkitRepo` returns false on an unreadable `package.json`).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `keeps the fetch hold when package.json is a named pipe` fails on `advise("curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ .bkit/templates/notes.md", dir)` returning no `permission` after the helper's 20-second spawn timeout, instead of `deny` with "outbound fetch". In this test, `dir` holds `.bkit/templates/notes.md` and `dir/package.json` is a FIFO made with `mkfifo` (skipped on Windows).

<!-- bkit:task 1 end -->
