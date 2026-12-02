Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Codex hold-once retry key collapses omitted or relative `cwd` across repos and holds non-canonical same-directory retries twice
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs:86`
  - **DONE WHEN:** `decideShell` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs` (and its `.codex/hooks/bkit-guardrails.cjs` mirror) normalizes the working directory with `path.resolve(ctx && typeof ctx.cwd === "string" && ctx.cwd ? ctx.cwd : process.cwd())` (matching `newEvidence` in `.bkit/core/hooks/guardrails-shell.js:340` and `normalizeIdentity` in `.bkit/core/hooks/gateguard-engine.js:167`) before building the `adviseOnceDelivery` signature, so omitted `payload.cwd` and relative `cwd: "."` isolate holds by each process's actual directory and a trailing-slash or `/./` retry in the same directory passes on the second call per `.bkit/core/.bkit/providers.md` § Permissions / auto-approve and `docs/decisions.jsonl` (`guardrail-tiers-parsed-on-script-hosts-globs-on-permission-tables`)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `Codex hold-once isolates omitted or relative cwd across repos and allows non-canonical same-directory retries` fails on an omitted-`cwd` or `cwd: "."` first call in `dirB` returning empty stdout (allow) after an abandoned hold in `dirA`, and on a `dirA` retry after a `dirA + "/"` hold returning `permissionDecision: "deny"` a second time

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `codexVerdict` in `index.integration.test.ts` omits `TMPDIR` isolation, permanently leaking ~49 orphaned `codex-ask` retry files per run into the real per-user OS temp directory
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/modules/index.integration.test.ts:843`
  - **DONE WHEN:** `codexVerdict` in `.bkit/core/engine/install/modules/index.integration.test.ts` passes `env: { ...process.env, TMPDIR: ..., TMP: ..., TEMP: ... }` pointing to a subdirectory under `GENERATED` (cleaned up by the existing `afterAll`), matching `guardrails-parity.integration.test.ts:65`, so running the permissions-parity suite leaves zero `codex-ask.perm-parity-codex-*.json` files in `os.tmpdir()/bkit-antigravity-retry-<uid>/` (which has no TTL per `.bkit/core/hooks/antigravity-hook.js:289-291`)
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `codexVerdict isolates Codex retry state inside GENERATED instead of leaking into os.tmpdir()` fails on `codexVerdict("git push origin dev")` creating a `codex-ask.perm-parity-codex-${process.pid}-*.json` file inside the real `os.tmpdir()/bkit-antigravity-retry-<uid>` directory

<!-- bkit:task 2 end -->
