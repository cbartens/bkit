# Brief: group 4 — Challenge round 1 findings (tests)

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

- Group 1: Fix OpenCode v2 read path, detached-daemon cwd and compaction re-arm — done
  - TASK 1: Support OpenCode v2 `input.path` and a derived project root in `bkit-guardrails.js` — done
  - TASK 2: Derive the project root in `bkit-gateguard.js` so the `tmp/` skip and the outside-repo hold work under a detached server — done
  - TASK 3: Re-arm the post-compaction advisory on OpenCode v2.6.5 in `bkit-rules.js` — done
  - TASK 4: Update the docs and refresh the mirrors — done
  - TASK 5: Retire the 6.3.0 and pre-fix dev OpenCode drivers so installed consumers get the fix on upgrade — done
- Group 2: Keep new top-level names out of the OpenCode managed blocks — done
  - TASK 6: Resolve the plugin folder without a managed-block import, so an upgraded edited driver still loads — done
  - TASK 7: Type the child environment in the Task 2 test so the project typecheck passes — done
- Group 3: Planned tests the build took over — done
  - TASK 8: Take over `skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo` from TASK 2 — done
- Group 4: Challenge round 1 findings — this group
  - TASK 9: Opening a second project makes the first project's callbacks use the second project's directory — open
  - TASK 10: Loading a shared plugin for a second project makes existing hooks apply that project's security policy — open

## The work

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** Opening a second project makes the first project's callbacks use the second project's directory
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.opencode/plugin/bkit-gateguard.js:241` · **Round:** 1
  - **DONE WHEN:** Each initializer captures its own validated project directory in the callbacks it registers or returns; later initializations cannot change earlier callbacks. Preserve the existing event/workdir precedence and file-location fallback, and refresh the matching mirrors.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` `retains each project directory across repeated server and setup initialization` fails when one imported plugin initializes A then B and A's retained before callback treats an absolute ordinary file inside A as an outside-repo write; exercise both v1 and v2 without an event directory.
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `retains each project allowlist across repeated server and setup initialization` fails in a detached child whose cwd is an empty directory when A allowlists github.com, B does not, and A's retained webfetch callback holds github.com after B initializes; exercise both v1 and v2 without an event directory or workdir.
<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** Loading a shared plugin for a second project makes existing hooks apply that project's security policy
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.opencode/plugin/bkit-guardrails.js:205` · **Round:** 1
  - **DONE WHEN:** Each `setup` or `server` invocation binds its own project directory into its callbacks in both source plugins and generated mirrors. Initializing another project cannot change an existing callback's allowlist, edit-tier root or retry-log repository; the existing event-directory and explicit-workdir precedence remains intact.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `keeps each OpenCode plugin instance's allowlist after another project loads` fails when two `server` or `setup` calls on one imported module use different repository allowlists and the first instance's saved callback subsequently uses the second allowlist.
    - `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` `keeps protected-file hard denials bound to the original OpenCode plugin instance` fails when a second initialization changes the root and the first instance's saved callback no longer hard-denies an absolute protected-file path in its own checkout on every call.
<!-- bkit:task 10 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit-guardrails.js` refuses `.env` once and denies `probe.pem` for both OpenCode v2 `{ path }` and v1 `{ filePath }` payloads | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 1 |
| `bkit-guardrails.js` allows allowlisted `webfetch https://github.com` and holds off-list `https://example.com` when `process.cwd()` is outside the repo | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 1 |
| `bkit-guardrails.js` lets an explicit shell `input.workdir` win over the derived project root when `process.cwd()` is outside the repo | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 1 |
| `bkit-gateguard.js` skips `tmp/` checklist and holds outside-repo `write` once when `process.cwd()` is outside the repo | Unit | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | 2 |
| `skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo` compiles under the project typecheck with `childEnv` typed as `NodeJS.ProcessEnv` | Unit | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | 7 |
| Take over skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo from TASK 2 | Unit | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | 8 |
| retains each project directory across repeated server and setup initialization | Unit | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | 9 |
| retains each project allowlist across repeated server and setup initialization | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| keeps each OpenCode plugin instance's allowlist after another project loads | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 10 |
| keeps protected-file hard denials bound to the original OpenCode plugin instance | Unit | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | 10 |
