# Brief: group 1 — Fix OpenCode v2 read path, detached-daemon cwd and compaction re-arm (tests)

Plan: OpenCode v2 plugins: read path, repo cwd and compaction Implementation Plan

## Why and what

### Context

Three defects in bkit's OpenCode plugin drivers under `opencode serve --service` (OpenCode v2.6.5): `guardRead` ignores the v2 `input.path` key, the detached server's `process.cwd()` breaks repo-relative checks in `bkit-guardrails.js` and `bkit-gateguard.js`, and `bkit-rules.js` never re-arms the post-compaction advisory after `/compact`. Issue: [#1288 — OpenCode v2 plugins miss read path, repo cwd and compaction](https://github.com/cbartens/bkit/issues/1288). Found during [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282).

**Related Issues:**

- #1288 — OpenCode v2 plugins miss read path, repo cwd and compaction — https://github.com/cbartens/bkit/issues/1288
- #1282 — Ship aligned smooth-run host settings across all five hosts — https://github.com/cbartens/bkit/issues/1282
- #1101 — Area: Agent permissions and tool safety

---

### Narrative

An agent on OpenCode v2.6.5 under the background server gets the same protection as on every other host: a `read` of `.env` or a `*.pem` key is held or denied, `webfetch` and `write` checks find the repository's own files, and after `/compact` the next tool result carries the rules-read advisory again.

### Success Criteria

- `guardRead` in `.bkit/core/.opencode/plugin/bkit-guardrails.js` reads `input.path ?? input.filePath ?? input.file_path`, holding `read` on `.env` once and hard-denying `read` on `*.pem` under both OpenCode v2 (`{ path }`) and v1 (`{ filePath }`) payloads.
- Both `bkit-guardrails.js` and `bkit-gateguard.js` resolve the project root (explicit `input.workdir` first, then the event or setup directory, then the plugin file's own location two levels up) and pass it as `cwd`, so with `process.cwd() === os.homedir()`: `webfetch https://github.com` is allowed on the first call using the repo's `.bkit/allowlist.json`; `write tmp/<file>` emits no GateGuard checklist; `write ../<file>` outside the repo is held once by `refuseEditTier`.
- `bkit-rules.js` re-arms the post-compaction rules-read advisory on OpenCode v2.6.5 `/compact` (against v2.6.5's real event name and payload shape, with unit coverage).
- `bkit upgrade` refreshes the `.opencode/plugin/*.js` mirrors cleanly, and `pnpm build` runs clean.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| `sed -i ''` shell-edit hold | `Exempt`: verified working on current `dev` (reproduced in Node on 2026-12-20), nothing to fix | none |
| `bkit-readguard.js` changes | `Exempt`: already supports both `path` and `filePath`; the issue does not ask for a change | follow-up if the same cwd issue shows |

### Sensitive-file changes

**Sensitive-file changes:** APPROVED by the owner (via manager, 2026-12-21): "Approve both"

## Where it fits

- Group 1: Fix OpenCode v2 read path, detached-daemon cwd and compaction re-arm — this group
  - TASK 1: Support OpenCode v2 `input.path` and a derived project root in `bkit-guardrails.js` — open
  - TASK 2: Derive the project root in `bkit-gateguard.js` so the `tmp/` skip and the outside-repo hold work under a detached server — open
  - TASK 3: Re-arm the post-compaction advisory on OpenCode v2.6.5 in `bkit-rules.js` — open
  - TASK 4: Update the docs and refresh the mirrors — no tests to write (code step still open)
  - TASK 5: Retire the 6.3.0 and pre-fix dev OpenCode drivers so installed consumers get the fix on upgrade — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Support OpenCode v2 `input.path` and a derived project root in `bkit-guardrails.js`
  - **UPDATE:** `guardRead` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: read `input.path ?? input.filePath ?? input.file_path` and build `hookContext({ cwd: root })`
  - **UPDATE:** `guardFetch` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: use `workdir ?? projectRoot` for `hookContext`, the hold key and the retry-log `cwd` instead of `process.cwd()`
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: add an optional `projectRoot` fourth argument and use `workdir ?? projectRoot` in the shell branch
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js`: managed-block `fileURLToPath` import and `PLUGIN_PROJECT_ROOT` from `import.meta.url` (`../..`)
  - **UPDATE:** `setup` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: remember `ctx.directory ?? ctx.location.directory`; `bkitGuardrailsBeforeV2` passes `event?.directory ?? remembered directory`
  - **UPDATE:** `server` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: remember `input.directory`; `bkitGuardrailsBeforeV1` passes it on
  - **READ:** `readVerdict` in `.bkit/core/hooks/guardrails-read.js`: the read verdict contract
  - **READ:** `hookContext` in `.bkit/core/hooks/guardrails-cmd.js`: how `cwd` becomes the allowlist search dirs
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: add the three tests below; drive the plugin from a child Node process whose `cwd` is an empty folder outside the repo, with the plugin rendered at `<GENERATED>/.opencode/plugin/` for the file-location fallback
  - **DONE WHEN:** `bkitGuardrails` reads the three keys and no `process.cwd()` is left in `guardFetch` or the shell branch's hold key; the three tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `opencode guardRead handles v2 path key for .env and private keys` fails on `{ path: ".env" }` and `{ path: "probe.pem" }` being allowed
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `opencode guardFetch resolves repo allowlist when process.cwd is outside the repo` fails on `https://github.com` being held as off-list
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `opencode shell workdir takes precedence over the derived project root` fails on a command in a linked-worktree `workdir` being judged against the plugin's own repo

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Derive the project root in `bkit-gateguard.js` so the `tmp/` skip and the outside-repo hold work under a detached server
  - **UPDATE:** `bkitGateguard` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`: take a `cwd` argument, pass it to `firstTouchAdvice`, and resolve the new-file existence test against it
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-gateguard.js`: managed-block `fileURLToPath` import and `PLUGIN_PROJECT_ROOT` from `import.meta.url` (`../..`)
  - **UPDATE:** `refuseEditTier` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`: pass the root to `editTierGate`
  - **UPDATE:** `advisoryFor` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`: pass the root to `prepareAdvice`
  - **UPDATE:** `denyFirstTouch` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`: pass the root to `bkitGateguard`
  - **UPDATE:** `snapshotNewFile` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`: resolve a relative path against the root
  - **UPDATE:** `setup` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`: remember `ctx.directory ?? ctx.location.directory`; the V2 hooks resolve the root as `event?.directory ?? remembered directory ?? PLUGIN_PROJECT_ROOT`
  - **UPDATE:** `server` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`: remember `input.directory`; the V1 hooks resolve the root the same way
  - **READ:** `editTierGate` in `.bkit/core/hooks/gateguard-engine.js`: its `cwd` parameter
  - **READ:** `prepareAdvice` in `.bkit/core/hooks/gateguard-engine.js`: its `cwd` parameter
  - **UPDATE:** `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts`: add the test below; run the hooks in a child Node process whose `cwd` is outside the repo
  - **DONE WHEN:** the test passes with `process.cwd()` outside the repo, and every existing test in the file still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` `skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo` fails on `tmp/probe.txt` getting a checklist and `../sibling.txt` being allowed

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Re-arm the post-compaction advisory on OpenCode v2.6.5 in `bkit-rules.js`
  - **UPDATE:** `setup` in `.bkit/core/.opencode/plugin/bkit-rules.js`: subscribe with `ctx.event.subscribe({ types: ["session.compaction.ended"] })`, read the stream in a non-awaited background loop, take the session id from `ev.data.sessionID`, and fail open on every error
  - **UPDATE:** `setupV2WithEvents` in `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`: mock `subscribe({ types })` as a stream and make each `compactListeners` entry push a v2.6.5-shaped `{ type, data: { sessionID } }` event; adapt the call sites that call `listener({ sessionID })`
  - **READ:** `rearmRulesCompactAdvice` in `.bkit/core/hooks/session-rules-advisory.js`: the re-arm function the loop calls
  - **DONE WHEN:** the new test and the four listed tests pass, and `setup` returns without waiting for the stream
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `opencode bkit-rules re-arms post-compaction advisory for v2.6.5 compaction events` fails on no advisory following a `{ type: "session.compaction.ended", data: { sessionID } }` event
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended` fails on the 2.x half, now driven through the stream mock, getting no compact advisory
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `delivers compact advisory once when an existing session state file cannot be overwritten` fails on the stream-driven event not re-arming the second session
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks` fails on the stream-driven event not re-arming, so the compact advisory is never delivered

<!-- bkit:task 3 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Retire the 6.3.0 and pre-fix dev OpenCode drivers so installed consumers get the fix on upgrade
  - **UPDATE:** `RETIRED_DRIVER_HASHES` in `.bkit/core/engine/install/write.ts`: add the six hashes listed under § Install engine to the `.opencode/plugin/bkit-guardrails.js`, `.opencode/plugin/bkit-gateguard.js` and `.opencode/plugin/bkit-rules.js` keys, each with a version comment
  - **UPDATE:** `docs/migrations.md`: one row for the retired OpenCode drivers, naming the three paths, the 6.3.0 and dev hashes, the replacement and `write.test.ts`
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: add the test below
  - **READ:** `hasRetiredDriver` in `.bkit/core/engine/install/write.ts`: how a driver hash triggers a whole-file replace
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** the new test passes; `no retired hash matches the driver of the template bkit ships today` still passes, so a second upgrade leaves the new drivers alone (idempotent); `pnpm build` exits 0
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `replaces unedited 6.3.0 and pre-fix dev OpenCode guardrails, gateguard and rules drivers` fails on a seeded 6.3.0 or pre-fix dev driver being kept below `// bkit:end` after upgrade

<!-- bkit:task 5 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit-guardrails.js` refuses `.env` once and denies `probe.pem` for both OpenCode v2 `{ path }` and v1 `{ filePath }` payloads | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 1 |
| `bkit-guardrails.js` allows allowlisted `webfetch https://github.com` and holds off-list `https://example.com` when `process.cwd()` is outside the repo | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 1 |
| `bkit-guardrails.js` lets an explicit shell `input.workdir` win over the derived project root when `process.cwd()` is outside the repo | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 1 |
| `bkit-gateguard.js` skips `tmp/` checklist and holds outside-repo `write` once when `process.cwd()` is outside the repo | Unit | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | 2 |
| `bkit-rules.js` re-arms `RULES_COMPACT_ADVISORY` on OpenCode `v2.6.5` compaction event payload shapes | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 3 |
| Upgrade replaces unedited 6.3.0 and pre-fix dev OpenCode guardrails, gateguard and rules drivers | Unit | `.bkit/core/engine/install/write.test.ts` | 5 |

### Planned tests that already exist

- TASK 3 `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended` — exists at `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:293`; update that test in place: add expectations, never remove or loosen one
- TASK 3 `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `delivers compact advisory once when an existing session state file cannot be overwritten` — exists at `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:687`; update that test in place: add expectations, never remove or loosen one
- TASK 3 `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks` — exists at `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:762`; update that test in place: add expectations, never remove or loosen one

## Deviations

- Read `.agents/rules.md` first and follow it, Managed-Run Rules included. Run `/bkit-build 1288` exactly as `.bkit/core/workflows/bkit-build.md` says, with publish=false: never push, never land or merge onto `dev`, never start a release. The manager lands the branch.
- The plan edits the OpenCode plugin guards in `.bkit/core/.opencode/plugin/` (`bkit-guardrails.js`, `bkit-gateguard.js`, `bkit-rules.js`). These are sensitive files (agent guards). Check that the plan's Sensitive-file changes section holds the owner's approval of these exact changes. If it doesn't, stop at that point and tell the manager; don't edit them before he has approved.
- Other builds are running in parallel on this machine. Before any test gate, check `uptime`, and wait while the load average is above 8. Don't touch another agent's uncommitted plan-related-issues edit in the main checkout. Never write a consumer's name or checkout path into tracked files.
