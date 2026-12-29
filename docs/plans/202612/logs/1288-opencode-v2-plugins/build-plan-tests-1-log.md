Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: read verdict contract (hard key file / refuse-once env, RETRY text) from .bkit/core/hooks/guardrails-read.js:35
SOURCE — TASK 1: allowlist search dirs from hookContext cwd/process.cwd from .bkit/core/hooks/guardrails-cmd.js:205
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `opencode guardRead handles v2 path key for .env and private keys`
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `opencode guardFetch resolves repo allowlist when process.cwd is outside the repo`
PASSES — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `opencode shell workdir takes precedence over the derived project root`: current guardrails shell branch already builds hookContext({cwd: workdir}) and keys the hold on the workdir, so the worktree call is allowed today; the test guards against the fix regressing workdir precedence
SOURCE — TASK 2: editTier tmp/ scratch and outside-repo refuse-once from .bkit/core/hooks/gateguard-engine.js:483
WROTE — TASK 2: `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` `skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo`
SOURCE — TASK 3: v2.6.5 event shape { type: session.compaction.ended, data: { sessionID } } and subscribe({ types }) stream from the brief task 3 UPDATE line; re-arm call rearmRulesCompactAdvice from .bkit/core/hooks/session-rules-advisory.js
WROTE — TASK 3: `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `opencode bkit-rules re-arms post-compaction advisory for v2.6.5 compaction events`
WROTE — TASK 3: `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended`
WROTE — TASK 3: `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `delivers compact advisory once when an existing session state file cannot be overwritten`
WROTE — TASK 3: `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks`
SOURCE — TASK 5: driver hashes 6.3.0 and dev (computed from git show v6.3.0 / HEAD sources, match the plan's § Install engine) from tests/fixtures/opencode-6.3.0 and tests/fixtures/opencode-dev-1288; replace-whole behaviour from .bkit/core/engine/install/write.ts:1135
WROTE — TASK 5: `.bkit/core/engine/install/write.test.ts` `replaces unedited 6.3.0 and pre-fix dev OpenCode guardrails, gateguard and rules drivers`
