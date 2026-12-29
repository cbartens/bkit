Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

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

## Gaps

None.

## Already landed

- Task 1 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "opencode shell workdir takes precedence over the derived project root" — passed at the group's red, and the tests step accepted it: current guardrails shell branch already builds hookContext({cwd: workdir}) and keys the hold on the workdir, so the worktree call is allowed today; the test guards against the fix regressing workdir precedence; no red is due
