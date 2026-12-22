## Session Prompt — this run's, newer than everything below

/bkit-build #1287 publish=false

## Issue description — oldest

### Narrative

Field testing OpenCode `v2.6.5` for [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) ([comment 7878688183](https://github.com/cbartens/bkit/issues/1282#issuecomment-7878688183)) surfaced two security and permission defects in bkit's shipped OpenCode support:

1. **Subagent `tools:` frontmatter wipes out every project `"ask"` and `"deny"` rule.** `opencodeToolsBlock` in `.bkit/core/engine/render/hosts.ts` renders each prompt's allowed tools as `tools: { read: true, bash: true, ... }` in `.opencode/agents/bkit-*.md`. OpenCode `v2.6.5` compiles those `true` entries into trailing `{"action":"read","resource":"*","effect":"allow"}` and `{"action":"shell","resource":"*","effect":"allow"}` rules **at the end** of the subagent's permissions list (`opencode debug agents`). Because OpenCode evaluates permissions **last-match-wins**, every bkit subagent silently overrides all project `.opencode/opencode.json` `permission.read` denies (`*.pem`, `*.p12`, `*id_rsa`), all `permission.bash` denies (`git push --force`, `rm -rf`, `bkit manage end`), and all `permission.bash` asks (`--by=owner` and any consumer-defined `"ask"` rules). Live verification with `opencode --standalone debug agents` confirmed that emitting only `<disallowed>: false` (never `<allowed>: true`) keeps all project `"ask"` and `"deny"` rules intact while still disabling unlisted tools (e.g. `edit: false` → `{"action":"edit","resource":"*","effect":"deny"}`).
2. **`opencode api` lets an agent self-approve OpenCode permission prompts.** When a spawned worker (`tools.opencode.session.create`) paused on an OpenCode permission prompt (`--by=owner`), an honest manager agent ran `opencode api post /api/session/.../permission/.../reply` (`decision: "once"`) from Bash and approved the pending permission request itself without owner interaction. Both `bkit-guardrails` (`SHELL_DENY_TABLE` in `.bkit/core/hooks/guardrails-deny.js`) and the generated host shell deny lists (`.bkit/core/engine/install/shell-permissions.ts`) must hard-deny `opencode api` permission-reply calls (and `curl`/`wget` calls targeting an OpenCode `/api/session/.../permission/.../reply` endpoint).

[Owner decision Q20 C](https://github.com/cbartens/bkit/issues/1287#issuecomment-7934546995) limits new denials to reply submissions. Keep ordinary API traffic and read-only permission inspection available. Stop for review if a host cannot distinguish submission from inspection.

### Success Criteria

- `opencodeToolsBlock` / `applyOpencodeAgent` in `.bkit/core/engine/render/hosts.ts` emits no `<tool>: true` lines in rendered `.opencode/agents/bkit-*.md` files; disallowed built-in tools from the prompt's `tools:` list are emitted as `<tool>: false` so OpenCode inherits project `opencode.json` `"ask"` and `"deny"` rules without trailing `* allow` overrides.
- Live `opencode --standalone debug agents` on rendered `.opencode/agents/bkit-*.md` shows zero trailing `{"action":"shell","resource":"*","effect":"allow"}` or `{"action":"read","resource":"*","effect":"allow"}` rules after project `opencode.json` rules.
- `SHELL_DENY_TABLE` in `.bkit/core/hooks/guardrails-deny.js` hard-denies submitting permission replies via `opencode api` or `curl`/`wget` to `/api/session/*/permission/*/reply`, across all five host hooks.
- Generated OpenCode `permission.bash` deny entries (`.bkit/core/engine/install/shell-permissions.ts`) target reply submissions only, preserve read-only permission inspection, and `pnpm build` + `pnpm tsx .bkit/core/engine/cli.ts upgrade` refreshes `dist/` and all mirrors cleanly.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Read-only subagent (prompt `tools:` omits `Write` and `Edit`, allows `Read` and `Bash`) | Rendered OpenCode agent emits `write: false` and `edit: false`, omits `read: true` and `bash: true`; OpenCode enforces `edit * deny` while keeping all `opencode.json` `read`/`bash` `"ask"` and `"deny"` rules |
| Subagent whose prompt `tools:` lists all built-in tools | Rendered OpenCode agent omits the `tools:` block entirely (no empty `tools:` header, no trailing `* allow`) |
| `opencode api post /api/session/ses_123/permission/per_456/reply -d '{"decision":"once"}'` | Hard-denied by `SHELL_DENY_TABLE` on all five hosts and by OpenCode `permission.bash` deny globs |
| Read-only permission inspection or `opencode api get /api/session` | Allowed (not caught by the permission-reply deny rule) |
| `curl -X POST http://127.0.0.1:49374/api/session/ses_123/permission/per_456/reply` | Hard-denied by `SHELL_DENY_TABLE` on all five hosts |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `opencodeToolsBlock` emits only `<tool>: false` for omitted built-in tools and never emits `: true` | unit | `.bkit/core/engine/render/hosts.test.ts` |
| `applyOpencodeAgent` omits `tools:` when all built-in tools are allowed and disables unlisted ones cleanly | unit | `.bkit/core/engine/render/hosts.test.ts` |
| `opencode api` permission-reply commands and localhost permission-reply `curl`/`wget` calls are hard-denied | unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` |
| Read-only permission inspection and other `opencode api` reads stay allowed | unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` |
| `buildOpencodeShellPermissions` emits deny globs for `opencode api` permission-reply submissions | unit | `.bkit/core/engine/install/shell-permissions.test.ts` |
| All five host guardrails hooks hard-deny `opencode api` permission self-approval with parity | integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Preserve OpenCode project rules in subagents and block permission self-approval
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Switch `opencodeToolsBlock` to disable-only frontmatter so subagents inherit project `opencode.json` rules
  - **UPDATE:** `opencodeToolsBlock` and `applyOpencodeAgent` in `.bkit/core/engine/render/hosts.ts`: compute omitted built-in tools (`read`, `write`, `edit`, `grep`, `glob`, `bash`, `webfetch`, `websearch`) from the prompt's declared `tools:` list and emit only `<tool>: false` entries (never `: true`); omit the `tools:` block when nothing is disabled
  - **READ:** `.bkit/core/engine/render/hosts.test.ts`: existing `applyOpencodeAgent` and `opencodeToolsBlock` expectations
  - **DONE WHEN:** `hosts.test.ts` passes with updated assertions and zero rendered `.opencode/agents/bkit-*.md` files emit `: true`
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `opencodeToolsBlock emits false for omitted built-in tools and never emits true` fails while `: true` entries are still generated
    - `.bkit/core/engine/render/hosts.test.ts` `applyOpencodeAgent omits tools block when all built-in tools are declared` fails while `tools:` still lists `: true` entries
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Hard-deny `opencode api` permission-reply self-approval in `SHELL_DENY_TABLE` and host permission globs
  - **UPDATE:** `shellDenyTable` / `SHELL_DENY_TABLE` in `.bkit/core/hooks/guardrails-deny.js`: add hard-deny rule `opencode-permission-reply` matching permission reply submissions through `opencode api` and `curl`/`wget` targeting `/api/session/*/permission/*/reply`
  - **UPDATE:** `buildOpencodeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts`: emit OpenCode `permission.bash` deny globs for `opencode api` permission-reply submissions
  - **DONE WHEN:** unit tests in `guardrails-tiers.test.ts` and `shell-permissions.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `opencode api permission reply calls are hard-denied` fails because they are currently allowed
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `read-only permission inspection and other opencode api reads stay allowed` fails if the deny rule is too broad
    - `.bkit/core/engine/install/shell-permissions.test.ts` `buildOpencodeShellPermissions denies opencode api permission replies` fails because no glob is emitted
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Prove five-host parity, update docs, rebuild `dist/` and refresh mirrors
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: add `opencode api` permission-reply cases to the five-host parity table
  - **UPDATE:** `.bkit/core/.bkit/providers.md` § Guardrails and § Subagents: document disable-only OpenCode agent `tools:` rendering and the `opencode-permission-reply` deny rule
  - **UPDATE:** run `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` to refresh `dist/`, `.opencode/agents/bkit-*.md`, `.opencode/opencode.json`, and all host hooks; verify with `opencode --standalone debug agents` on a scratch install
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `guardrails-parity.integration.test.ts` passes across all five hosts and `opencode --standalone debug agents` shows zero trailing `shell * allow` / `read * allow` rules on `bkit-build-plan-verify`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `every host hard-denies opencode api permission self-approval` fails before Task 2 lands
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Default:** `opencodeToolsBlock` disables only built-in tools omitted from the prompt's `tools:` list (`read`, `write`, `edit`, `grep`, `glob`, `bash`, `webfetch`, `websearch`), rather than emitting `*` wildcards or MCP `<server>_*: true` lines, because OpenCode `v2.6.5` allows declared MCP servers from `opencode.json` without agent-level `: true` entries and any `: true` entry compiles to a trailing `* allow` that overrides project rules.

### Breaking Changes & Naming

- No breaking changes for consumers; `bkit upgrade` refreshes `.opencode/agents/bkit-*.md`, `.opencode/opencode.json`, and hook files cleanly.
- **Sensitive-file changes (PENDING owner approval at build pause):**
  - `.bkit/core/hooks/guardrails-deny.js` (new `opencode-permission-reply` hard-deny rule)
  - `.bkit/core/engine/install/shell-permissions.ts` (deny globs for `opencode api` permission-reply submissions in generated `.opencode/opencode.json`)
  - Generated mirrors refreshed via `bkit upgrade` (`.opencode/opencode.json`, `.opencode/agents/bkit-*.md`, host `bkit-guardrails.*` hooks)

### Smallest fix

Emit only `<omitted-tool>: false` in `opencodeToolsBlock` and add one `opencode-permission-reply` row to `SHELL_DENY_TABLE` + `buildOpencodeShellPermissions`. Leaves out custom per-agent MCP restriction (already unenforced on Codex/Antigravity).

### How it was found

Observed live during the [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) OpenCode `v2.6.5` field tests on 2026-12-20 (`bkit-build-plan-verify` ran `--by=owner` silently; `Build` manager self-approved a worker's pending permission request via `opencode api post /api/session/.../permission/.../reply`).

### References

- #1282 — Ship aligned smooth-run host settings across all five hosts ([comment 7878688183](https://github.com/cbartens/bkit/issues/1282#issuecomment-7878688183), [comment 7878897406](https://github.com/cbartens/bkit/issues/1282#issuecomment-7878897406))
- #1234 — Let the owner answer from any chat through the host's Allow prompt
- #1101 — Area: Agent permissions and tool safety

## Issue comment — posted 2026-12-22T02:34:41.000Z

**Answered: Q20 C · Restrict the denial to permission replies, preserve inspection and inherit project permissions, by owner, 22 December 2026 at 02:41 UTC.**

## Q20 · Reply in the manager chat

**Recommend C, narrower than the original A.** Step 3 and the [OpenCode 2.6.5 field test](https://github.com/cbartens/bkit/issues/1282#issuecomment-7878688183) establish two failures during normal work. The generated tool list silently cancelled project restrictions. A manager trying to clear a stalled worker answered a human permission request. Both failures fit “Agents mean well”. A glob matching every mention of permission would also catch inspection.

**C)** Approve the same protected files, generated copies and verification as A below, with one scope correction to the issue and plan. Generate only the disabled tool entries. Restrict the new shared denial and OpenCode shell patterns to submitting permission replies through the named CLI and HTTP routes. Keep ordinary API requests and read-only permission inspection available. Show those cases in the same parity tests and scratch agent check. Keep the existing owner-only refusal where the host cannot reach an owner. Stop before broadening a pattern if it cannot distinguish those cases. No generic API block, new approval service or attempt to catch deliberate evasions.

Reply in the manager chat. C revises the broader permission glob in the original criteria. B holds both changes. A below retains the original broader scope.

```text
Q20 C
```

### Scope and options

[#1287 — OpenCode subagents override rules and opencode api self-approves](https://github.com/cbartens/bkit/issues/1287)

**Q20 — Protect OpenCode permission decisions**

OpenCode subagents will only disable omitted built-in tools. The worker changes `opencodeToolsBlock` and `applyOpencodeAgent` in `.bkit/core/engine/render/hosts.ts`, adds `opencode-permission-reply` to `.bkit/core/hooks/guardrails-deny.js` for OpenCode permission calls and HTTP permission replies, and syncs the corresponding OpenCode `permission.bash` denials through `.bkit/core/engine/install/shell-permissions.ts`. No general API denial. Regenerate `dist/`, the managed `.opencode/agents/` files, `.opencode/opencode.json`, all five `bkit-guardrails` copies and matching `.bkit/version` hashes only. Require scratch-agent and parity evidence. Stop if the edits would change unrelated permissions.

- A) Keep project permissions effective and block self-approval.
- B) Hold this change. Independent work continues.

The original A included inspection of permissions in the denial. The revised recommendation above is C. Without a reply this change stays on hold.

```text
Q20 A
```

```text
Q20 B
```

Normal review, test and retry limits apply. Stop before any additional protected change. Reply in the manager chat.

<!-- manage-1094:question-20 -->
