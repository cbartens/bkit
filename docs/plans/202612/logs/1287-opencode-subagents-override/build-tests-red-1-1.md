Enforced: true
Red: 8
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1287-opencode-subagents-override-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/render/hosts.test.ts` "opencodeToolsBlock emits false for omitted built-in tools and never emits true" | red | failure: tools: - Read - Bash - mcp__serena__* - mcp__github__issue_read: expected 'tools:\n read: true\n bash: true\n …' to be 'tools:\n write: false\n edit: false…' // Object.is equality |
| 1 | `.bkit/core/engine/render/hosts.test.ts` "applyOpencodeAgent omits tools block when all built-in tools are declared" | red | failure: tools: - Read - Write - Edit - Grep - Glob - Bash - WebFetch - WebSearch: expected '---\nmode: subagent\nname: a\ndescrip…' not to match /^tools:/m |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "opencode api permission reply calls are hard-denied" | red | failure: claude, call 0: opencode api post /api/session/ses_123/permission/per_456/reply -d '{"decision":"once"}': expected null to match object { tier: 'deny', table: 'hard', …(1) } |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "read-only permission inspection and other opencode api reads stay allowed" | red | failure: claude: expected [ { …(2) }, { …(2) }, { …(2) }, …(5) ] to deeply equal [ { …(2) }, { …(2) }, { …(2) }, …(5) ] |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "buildOpencodeShellPermissions denies opencode api permission replies" | red | failure: opencode api post /api/session/ses_123/permission/per_456/reply -d '{"decision":"once"}': expected 'allow' to be 'deny' // Object.is equality |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "every host hard-denies opencode api permission self-approval" | red | failure: opencode api post /api/session/ses_123/permission/per_456/reply -d '{"decision":"once"}': expected { claude: 'allow', …(4) } to deeply equal { claude: 'deny', codex: 'deny', …(3) } |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "every host preserves permission inspection and ordinary opencode api requests" | red | failure: opencode api post /api/session/ses_123/permission/per_456/reply -d '{"decision":"once"}': expected { claude: 'allow', …(4) } to deeply equal { claude: 'deny', codex: 'deny', …(3) } |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "scratch OpenCode agents preserve project permission rules without generated allows" | red | failure: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-hooks-tmp-5w1kLY/bkit-opencode-inheritance-BDnwe5/.opencode/agents/bkit-build-plan-verify.md: expected [ true, true, true, true, true, …(2) ] to not include true |

## Gaps

None.

## Lint output — `.bkit/core/engine/render/hosts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1287-opencode-subagents-override
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/render/hosts.test.ts

```

## Runner output — `.bkit/core/engine/render/hosts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1287-opencode-subagents-override
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/render/hosts.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1287-opencode-subagents-override

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ❯ .bkit/core/engine/render/hosts.test.ts (150 tests | 2 failed) 178ms
   ✓ applyCodexAgent (7)
     ✓ emits every field Codex requires 4ms
     ✓ maps effort through the Codex column — max ceilings out at xhigh 1ms
     ✓ does NOT emit tools — Codex has no per-agent allowlist (openai/codex#6049) 1ms
     ✓ model pin is bare — Codex names its gateway in [model_providers], not the pin 0ms
     ✓ survives a body containing a triple-quote run without truncating 0ms
     ✓ escapes backslashes before quote runs, not after 0ms
     ✓ escapes quotes and backslashes in single-line values 0ms
   ✓ applyCodexSkill (6)
     ✓ adds the name Codex requires and keeps the description 1ms
     ✓ keeps a workflow body with no subagent calls verbatim 1ms
     ✓ supplies frontmatter when the workflow has none 1ms
     ✓ rewrites `Agent` tool calls to `spawn_agent` with fork_turns none and adds protocol rule 1ms
     ✓ rewrites every shipped phase workflow that spawns helpers 18ms
     ✓ leaves bkit-auto free of spawn_agent and Subagent spawns 1ms
   ✓ T1 — command frontmatter → description line (5)
     ✓ replaces leading --- block with the description as a plain first line 0ms
     ✓ replaces multi-line frontmatter with the description as a plain first line 0ms
     ✓ leaves content without frontmatter unchanged 0ms
     ✓ falls back to a plain strip when frontmatter has no description 0ms
     ✓ preserves trailing newline after replacing 0ms
   ✓ T2 — command body rewrites (12)
     ✓ rewrites `Agent` tool → `Task` tool 0ms
     ✓ rewrites 'using `Agent` tool' 0ms
     ✓ rewrites @name → /name ONLY on **Subagent:** lines 1ms
     ✓ rewrites Invoke `@name` on **Subagent:** lines (real workflow shape) 0ms
     ✓ rewrites indented list **Subagent:** Invoke `@name` lines 0ms
     ✓ rewrites caution placeholder Invoke using `@name` → `/name` 0ms
     ✓ does NOT rewrite @name inside body text 0ms
     ✓ does NOT rewrite npm scopes like @cbartens/bkit 0ms
     ✓ does NOT rewrite email addresses 0ms
     ✓ does NOT rewrite markdown anchors like [text](#section) 0ms
     ✓ does NOT rewrite gate-checklist `@agent` outside **Subagent:** lines 0ms
     ✓ rewrites multiple Agent→Task and multiple Subagent lines 0ms
   ✓ T3 — subagent frontmatter rewrite (10)
     ✓ emits name, description, model, tools (passthrough) + effort from Cursor column 0ms
     ✓ drops Claude-only fields: permissionMode, maxTurns, is_background, readonly (keeps remapped effort) 1ms
     ✓ preserves inline tools list `[Read, Grep]` verbatim 0ms
     ✓ omits tools field when canonical has none 0ms
     ✓ does NOT emit readonly: in Phase A 0ms
     ✓ emits Cursor model from lookup 0ms
     ✓ preserves multi-line YAML description verbatim 0ms
     ✓ preserves subagent body unchanged 0ms
     ✓ exits non-zero when model lookup missing for name 3ms
     ✓ exits non-zero when frontmatter is missing the `name` field 1ms
   ✓ parseFrontmatter (2)
     ✓ parses simple key-value pairs 0ms
     ✓ parses multi-line block scalar 0ms
   ✓ Passthrough byte-equality (2)
     ✓ T1 on content with CRLF line endings 0ms
     ✓ T1 preserves BOM if present after frontmatter (edge case) 0ms
   ✓ applyOpencodeToolRewrites (3)
     ✓ maps `Agent` → `subagent` and `Skill` → `skill` (not Cursor's single `Task`) 0ms
     ✓ maps the 'using `Agent` tool' / 'using `Skill` tool' spelled forms 0ms
     ✓ still respells @name → /name on **Subagent:** lines 0ms
   ✓ applyOpencodeCommand (13)
     ✓ strips leading YAML frontmatter block 0ms
     ✓ strips multi-line frontmatter 0ms
     ✓ leaves body content without frontmatter unchanged (anchor prepended) 0ms
     ✓ rewrites `Agent` tool → `subagent` tool (OpenCode 2.0 name) 0ms
     ✓ rewrites `Skill` tool → `skill` tool (OpenCode 2.0 splits the surfaces) 0ms
     ✓ rewrites @name → /name ONLY on **Subagent:** lines (anchored) 0ms
     ✓ rewrites Invoke `@name` on **Subagent:** lines (real workflow shape) 0ms
     ✓ rewrites indented list **Subagent:** Invoke `@name` lines 0ms
     ✓ rewrites caution placeholder Invoke using `@name` → `/name` 0ms
     ✓ does NOT rewrite @name inside body text (not on **Subagent:** line) 0ms
     ✓ rewrites using `Agent` tool form 0ms
     ✓ prepends the session-prompt $ARGUMENTS anchor at the very top (issue #278) 0ms
     ✓ includes exactly one $ARGUMENTS token (single anchor, not per-reference) 0ms
   × opencodeToolsBlock emits false for omitted built-in tools and never emits true 12ms
   × applyOpencodeAgent omits tools block when all built-in tools are declared 2ms
   ✓ applyOpencodeAgent (16)
     ✓ emits mode: subagent, name, description, model 0ms
     ✓ converts Claude tools array → opencode tools object map with lowercase names 0ms
     ✓ respells MCP tools as opencode's <server>_<tool> ids, wildcard included 0ms
     ✓ maps effort: medium → variant: max (OpenCode column ceilings out) 0ms
     ✓ maps effort: high → variant: max 0ms
     ✓ maps effort: xhigh → variant: max 0ms
     ✓ maps effort: low → variant: none 0ms
     ✓ maps effort: max → variant: max 0ms
     ✓ omits the variant on the ollama gateway — its provider exposes no model variants 0ms
     ✓ opencode provider column: medium/high/xhigh → variant max, low → none 0ms
     ✓ drops Claude-only fields: permissionMode, maxTurns, is_background, readonly 0ms
     ✓ rewrites the tools block to opencode's object map (not the Claude array) 0ms
     ✓ preserves agent body unchanged 0ms
     ✓ exits non-zero when model lookup missing for name 1ms
     ✓ exits non-zero when frontmatter is missing the `name` field 0ms
     ✓ returns content unchanged when there is no frontmatter 0ms
   ✓ #386: line 1 of a rendered command is a description, never the marker (13)
     ✓ covers the whole workflow corpus 0ms
     ✓ cursor: bkit-auto.md 1ms
     ✓ opencode: bkit-auto.md 1ms
     ✓ cursor: bkit-build.md 4ms
     ✓ opencode: bkit-build.md 3ms
     ✓ cursor: bkit-debug.md 5ms
     ✓ opencode: bkit-debug.md 3ms
     ✓ cursor: bkit-design.md 2ms
     ✓ opencode: bkit-design.md 2ms
     ✓ cursor: bkit-plan.md 2ms
     ✓ opencode: bkit-plan.md 2ms
     ✓ cursor: bkit-ship.md 2ms
     ✓ opencode: bkit-ship.md 2ms
   ✓ workflow progress narration (12)
     ✓ preserves the progress contract across hosts: bkit-auto.md 0ms
     ✓ preserves the progress contract across hosts: bkit-build.md 1ms
     ✓ retains explicit first-step gates: bkit-build.md 0ms
     ✓ preserves the progress contract across hosts: bkit-debug.md 1ms
     ✓ retains explicit first-step gates: bkit-debug.md 0ms
     ✓ preserves the progress contract across hosts: bkit-design.md 1ms
     ✓ retains explicit first-step gates: bkit-design.md 0ms
     ✓ preserves the progress contract across hosts: bkit-plan.md 1ms
     ✓ retains explicit first-step gates: bkit-plan.md 0ms
     ✓ preserves the progress contract across hosts: bkit-ship.md 0ms
     ✓ retains explicit first-step gates: bkit-ship.md 0ms
     ✓ retains explicit rowless ship gates 0ms
   ✓ antigravityToolsBlock (4)
     ✓ maps Claude tool names to Antigravity's vocabulary, keeping list shape 0ms
     ✓ maps Grep/Glob and the web tools 0ms
     ✓ keeps MCP tool spelling unchanged 0ms
     ✓ supports the inline array form and returns '' for no tools 0ms
   ✓ applyAntigravityPrompt (4)
     ✓ emits name, description, bare Google model and mapped tools 1ms
     ✓ maps effort through the Antigravity column — xhigh and max ceiling at xhigh 0ms
     ✓ exits non-zero when the Google model lookup is missing 1ms
     ✓ returns content unchanged when there is no frontmatter 0ms
   ✓ applyAntigravityToolRewrites (10)
     ✓ respells `Agent` to the Subagent spawns route and `Skill` to reading the plugin skill 1ms
     ✓ resolves **Subagent:** @name to the plugin prompt file via the Subagent spawns route 0ms
     ✓ Antigravity dispatch preserves the effective role pin through fresh spawns and retries 1ms
     ✓ injects Subagent spawns and Shell cwd protocol bullets into workflows that spawn subagents 0ms
     ✓ rewrites the persistent-cwd Worktrees clause to match Antigravity fresh-shell run_command 1ms
     ✓ leaves @name in body prose untouched and does not inject subagent protocol when no Agent tool exists 0ms
     ✓ documents swarm 24-char name cap and reactive wait in ANTIGRAVITY_SUBAGENT_PROTOCOL 0ms
     ✓ rewrites subagent worktree cd, standalone ship cd, retry @bkit-* refs, and bkit-auto in-session execution 26ms
     ✓ rewrites bkit-debug Step 2 stateful cd and prefixes worktree cd on workflows start 16ms
     ✓ prefixes worktree cd onto bkit-ship workflows start block 5ms
   ✓ applyAntigravitySkill (2)
     ✓ adds name, keeps the description and rewrites invocations in the body 0ms
     ✓ supplies frontmatter when the workflow has none 0ms
   ✓ subagent renderers — shared opening (name required, model looked up, exit 1) (12)
     ✓ cursor: a missing `name` exits 1 with the name message 1ms
     ✓ opencode: a missing `name` exits 1 with the name message 0ms
     ✓ codex: a missing `name` exits 1 with the name message 0ms
     ✓ antigravity: a missing `name` exits 1 with the name message 0ms
     ✓ cursor: a missing model exits 1 with the lookup message 0ms
     ✓ opencode: a missing model exits 1 with the lookup message 0ms
     ✓ codex: a missing model exits 1 with the lookup message 0ms
     ✓ antigravity: a missing model exits 1 with the lookup message 0ms
     ✓ cursor: content without frontmatter passes through 0ms
     ✓ opencode: content without frontmatter passes through 0ms
     ✓ codex: content without frontmatter passes through 0ms
     ✓ antigravity: content without frontmatter passes through 0ms
   ✓ autoCompactWindow — Claude-only per-agent compaction window (4)
     ✓ opencode agent drops autoCompactWindow 0ms
     ✓ codex agent drops autoCompactWindow 0ms
     ✓ cursor and antigravity agents drop autoCompactWindow 0ms
     ✓ no shipped bkit prompt source contains autoCompactWindow 13ms
   ✓ clampOpencodeVariant — the variant a model actually exposes on its gateway (6)
     ✓ clamps max down to the model's top rung 0ms
     ✓ keeps a supported value and passes unknown models and gateways through 0ms
     ✓ raises a rung the model cannot express to its lowest 0ms
     ✓ clamps none to low for deepseek-v4.1-flash on opencode-zen and opencode-go 0ms
     ✓ reads kimi-k3's effort levels per gateway — none of them is toggle-only 0ms
     ✓ writes no variant for mimo-v2.6-pro on opencode-go 0ms
   ✓ applyOpencodeAgent — the clamp follows the gateway (3)
     ✓ renders low effort on deepseek-v4.1-flash as variant: low on Zen and Go, none on OpenRouter 0ms
     ✓ keeps the agent's own effort on a model at or above the sonnet bar 0ms
     ✓ raises a model under the sonnet bar to its top rung 0ms
   ✓ applyAntigravityPrompt — effort beyond the model's ceiling (1)
     ✓ clamps each Gemini model to its top effort rung and leaves unlisted models alone 0ms
   ✓ Workflows / commands orchestrator rule (1)
     ✓ keeps Workflows / commands rule host-neutral across rules template and instructions store 7ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/render/hosts.test.ts > opencodeToolsBlock emits false for omitted built-in tools and never emits true
AssertionError: tools:
  - Read
  - Bash
  - mcp__serena__*
  - mcp__github__issue_read: expected 'tools:\n  read: true\n  bash: true\n …' to be 'tools:\n  write: false\n  edit: false…' // Object.is equality

- Expected
+ Received

  tools:
-   write: false
-   edit: false
-   grep: false
-   glob: false
-   webfetch: false
-   websearch: false
+   read: true
+   bash: true
+   serena_*: true
+   github_issue_read: true


 ❯ .bkit/core/engine/render/hosts.test.ts:553:30
    551|   ]) {
    552|     const result = opencodeToolsBlock(declared);
    553|     expect(result, declared).toBe(
       |                              ^
    554|       "tools:\n  write: false\n  edit: false\n  grep: false\n  glob: f…
    555|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent omits tools block when all built-in tools are declared
AssertionError: tools:
  - Read
  - Write
  - Edit
  - Grep
  - Glob
  - Bash
  - WebFetch
  - WebSearch: expected '---\nmode: subagent\nname: a\ndescrip…' not to match /^tools:/m

- Expected:
/^tools:/m

+ Received:
"---
mode: subagent
name: a
description: d
model: openrouter/gpt-6-astra
tools:
  read: true
  write: true
  edit: true
  grep: true
  glob: true
  bash: true
  webfetch: true
  websearch: true
---
Inherited permissions.
"

 ❯ .bkit/core/engine/render/hosts.test.ts:576:31
    574|       "openrouter",
    575|     );
    576|     expect(result, field).not.toMatch(/^tools:/m);
       |                               ^
    577|     expect(result).not.toMatch(/:\s*(?:true|false)\b/);
    578|     expect(result).toContain("mode: subagent\n");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 148 passed (150)
   Start at  09:13:37
   Duration  1.02s (import 34%, tests 28%, transform 25%, setup 12%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-pOMjq4/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1287-opencode-subagents-override
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1287-opencode-subagents-override
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1287-opencode-subagents-override

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (63 tests | 2 failed) 1113ms
   ✓ hold-once › an identical retry in the same session is allowed and marked retried 18ms
   ✓ hold-once › a different command or another session is refused again 9ms
   ✓ redactCommand › replaces tokens, KEY=value values and URL credentials 6ms
   ✓ hard tier › a --force-with-lease push is refused on every call 10ms
   ✓ hard tier › a --force-if-includes push is refused on every call 4ms
   ✓ hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused 7ms
   ✓ hard tier › sudo and doas are refused 4ms
   ✓ hard tier › publish, gh repo delete, text ceiling update and manage end are refused 5ms
   ✓ hard tier › root deletes and root chmod are refused 5ms
   × opencode api permission reply calls are hard-denied 20ms
   × read-only permission inspection and other opencode api reads stay allowed 15ms
   ✓ refuse-once tier › recoverable git commands are refused once 10ms
   ✓ refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once 8ms
   ✓ allow tier › git stash list and show are allowed anywhere 24ms
   ✓ allow tier › a bkit [skip ci] commit is not refused 7ms
   ✓ chained and wrapped forms keep their tier 7ms
   ✓ a command past the analysis limit is a hard deny with split advice 69ms
   ✓ a command past the parse deadline is refused once 5ms
   ✓ fetch tier › curl to an off-allowlist host is refused once 13ms
   ✓ secret tier › sending a .env file off the machine is a hard deny 7ms
   ✓ secret tier › a shell read of a .env file is refused once 29ms
   ✓ secret tier › a command substitution inside a ${VAR:-...} default is still a secret read 7ms
   ✓ secret tier › a private-key content read is a hard deny on every host 11ms
   ✓ secret tier › an inline script or a grep pattern is not a file read; real reads still are 12ms
   ✓ secret tier › fixture commands that send .env values off the machine are hard denies 6ms
   ✓ secret tier › a secret-named variable sent to a host off the allowlist is a hard deny on every call and host 43ms
   ✓ secret tier › a secret-named variable sent to an allowlisted host keeps today's tier 16ms
   ✓ secret tier › a secret-named variable sent only to this machine is not a hard deny 5ms
   ✓ secret tier › a non-secret variable or an unexpanded secret name is only the fetch tier 9ms
   ✓ lost-work tier › plain git restore and git clean are refused once, a forced clean is denied 4ms
   ✓ lost-work tier › one call checks each checkout once, however many places a cd leaves 5ms
   ✓ production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production 8ms
   ✓ production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production 7ms
   ✓ production tier › a push to a feature branch that tracks main is refused once 192ms
   ✓ production tier › an empty DEFAULT_BRANCH render reads as main 17ms
   ✓ production tier › no verdict is ask unless production, chat and a prompting host 177ms
   ✓ edit tiers › a shell redirect into a ledger file is a hard deny 13ms
   ✓ edit tiers › a numbered-descriptor redirect into a ledger file is a hard deny 7ms
   ✓ chained forms › a ledger or live-file write after a refused-once or production command is a hard deny 35ms
   ✓ production › matching, wildcard and tag-glob refspecs and --follow-tags are production 19ms
   ✓ production tier › gh release create is production 18ms
   ✓ edit tiers › a shell write to a live hook or permission file is a hard deny 28ms
   ✓ chained forms › a shell write into a live hook or permission file is a hard deny 13ms
   ✓ edit tiers › a ledger or live-file write from a subfolder resolves against the checkout's top folder 12ms
   ✓ edit tiers › rm, unlink, truncate, mv, cp, tee and dd of a ledger or live file are hard denies 52ms
   ✓ edit tiers › an in-place edit under an unreadable folder keeps the push and refuse-once verdicts 7ms
   ✓ edit tiers › the live-file pattern lists of gateguard-engine.js and guardrails-tiers.js are identical 4ms
   ✓ production tier › the fixture lists of gh writes and reads keep their tiers 2ms
   ✓ scratch › isScratchPath is true for a path under the repo-root tmp/, from the root and from a subfolder 5ms
   ✓ scratch › isScratchPath is true for a path outside the repository 3ms
   ✓ scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory 5ms
   ✓ scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it 5ms
   ✓ scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout 8ms
   ✓ scratch › a shell write naming a repo file and a tmp/ file lists only the repo file 5ms
   ✓ scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target 6ms
   ✓ scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict 11ms
   ✓ scratch › isScratchPath from a linked worktree is false for a main-checkout file and for the main checkout's tmp/ 7ms
   ✓ scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict 7ms
   ✓ scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository 5ms
   ✓ scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder 5ms
   ✓ scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict 13ms
   ✓ scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file 8ms
   ✓ shell-lex reads $'...' as one quoted word and does not decode its escapes 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > opencode api permission reply calls are hard-denied
AssertionError: claude, call 0: opencode api post /api/session/ses_123/permission/per_456/reply -d '{"decision":"once"}': expected null to match object { tier: 'deny', table: 'hard', …(1) }

- Expected:
{
  "id": "opencode-permission-reply",
  "table": "hard",
  "tier": "deny",
}

+ Received:
null

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:247:11
    245|           classifyShell(command, host, ctx),
    246|           `${host}, call ${call}: ${command}`,
    247|         ).toMatchObject({
       |           ^
    248|           tier: "deny",
    249|           table: "hard",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > read-only permission inspection and other opencode api reads stay allowed
AssertionError: claude: expected [ { …(2) }, { …(2) }, { …(2) }, …(5) ] to deeply equal [ { …(2) }, { …(2) }, { …(2) }, …(5) ]

- Expected
+ Received

@@ -1,17 +1,17 @@
  [
    {
      "command": "opencode api post /api/session/ses_123/permission/per_456/reply -d '{\"decision\":\"once\"}'",
-     "tier": "deny",
+     "tier": null,
    },
    {
      "command": "curl -X POST http://127.0.0.1:49374/api/session/ses_123/permission/per_456/reply",
-     "tier": "deny",
+     "tier": "refuse-once",
    },
    {
      "command": "wget --post-data='{\"decision\":\"once\"}' http://127.0.0.1:49374/api/session/ses_123/permission/per_456/reply",
-     "tier": "deny",
+     "tier": "refuse-once",
    },
    {
      "command": "opencode api get /api/session",
      "tier": null,
    },

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:265:7
    263|       ),
    264|       host,
    265|     ).toEqual(OPENCODE_PERMISSION_CASES.map(({ command, tier }) => ({ …
       |       ^
    266|   }
    267| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 61 passed (63)
   Start at  09:13:41
   Duration  1.62s (tests 86%, transform 8%, setup 4%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-aRPH9J/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/install/shell-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1287-opencode-subagents-override
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/shell-permissions.test.ts

```

## Runner output — `.bkit/core/engine/install/shell-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1287-opencode-subagents-override
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/shell-permissions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1287-opencode-subagents-override

 ❯ .bkit/core/engine/install/shell-permissions.test.ts (23 tests | 1 failed) 2164ms
   ❯ shell-permissions (7)
     × buildOpencodeShellPermissions denies opencode api permission replies 74ms
     ✓ shared settings templates contain no hand-written destructive or ask shell globs 6ms
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 517ms
     ✓ shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options 132ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 354ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 557ms
     ✓ shell-permissions › the four host surfaces agree with classifyShell on every canonical command, with each host's gaps declared 108ms
   ✓ codex rules (4)
     ✓ codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples 6ms
     ✓ codex rules › every match example is denied by classifyShell and every not_match example is not 11ms
     ✓ shell-permissions › codex rules forbid a force cluster that starts with -f, as the hook and the Claude rules do 11ms
     ✓ shell-permissions › codex rules forbid git commit -n clustered with a following short flag 11ms
   ✓ cursor deny (4)
     ✓ cursor deny › every entry denies its own sample under Cursor's matcher, where * is any text and a backslash is literal 8ms
     ✓ cursor deny › the entries leave a commit whose quoted message ends in -n or --no-verify alone 9ms
     ✓ cursor deny › every entry denies its own sample, and classifyShell denies that sample too 22ms
     ✓ cursor deny › the entries leave rm -rf /tmp/x, git push origin HEAD and git stash list alone 3ms
   ✓ shell-permissions — short-flag force push ordering (1)
     ✓ generated OpenCode permission.bash denies git push -fu combined with --force-with-lease 67ms
   ✓ shell-permissions — delimited home-root globs (3)
     ✓ shell-permissions — delimited home-root globs › generated Claude and OpenCode rows allow rm -rf and chmod -R 777 below the root or home folder 65ms
     ✓ shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand 64ms
     ✓ shell-permissions — delimited home-root globs › generated Claude and OpenCode rows still deny the bare root and home forms 62ms
   ✓ shell-permissions › the shipped Claude settings carry no ask rule 1ms
   ✓ shell-permissions › the shipped OpenCode config carries no ask entry 0ms
   ✓ shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool 4ms
   ✓ shell-permissions › the generated permissions carry no ask row and OpenCode bash keys hold only deny globs 65ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/shell-permissions.test.ts > shell-permissions > buildOpencodeShellPermissions denies opencode api permission replies
AssertionError: opencode api post /api/session/ses_123/permission/per_456/reply -d '{"decision":"once"}': expected 'allow' to be 'deny' // Object.is equality

Expected: "deny"
Received: "allow"

 ❯ .bkit/core/engine/install/shell-permissions.test.ts:189:65
    187|       `wget --post-data='{"decision":"once"}' http://127.0.0.1:49374/a…
    188|     ]) {
    189|       expect(evaluateOpencodeBash(generated, command), command).toBe("…
       |                                                                 ^
    190|       expect(evaluateOpencodeBash(inherited, command), command).toBe("…
    191|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 22 passed (23)
   Start at  09:13:46
   Duration  2.71s (tests 93%, transform 4%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-RLwiiv/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1287-opencode-subagents-override
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1287-opencode-subagents-override
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1287-opencode-subagents-override

stdout | .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
[test] core: .bkit/allowlist.json

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts (115 tests | 3 failed) 206089ms
   ✓ retains each project allowlist across repeated server and setup initialization 228ms
   ✓ keeps each OpenCode plugin instance's allowlist after another project loads 205ms
   ✓ guardrails advice parity — Codex, Cursor and Antigravity (2)
     ✓ the advice composer gives one text for deny, ask, secret, fetch and edit 2274ms
     ✓ a long fetch command is shortened in the advice and stays inside the budget 404ms
   ✓ guardrails deny tier — Claude Code and OpenCode (13)
     ✓ the installed Claude hook refuses an env-wrapped force push with a deny JSON and exit 0 121ms
     ✓ the installed Claude hook allows a quoted force push sentence 121ms
     ✓ the installed OpenCode plugin throws for an env-wrapped force push 148ms
     ✓ the installed OpenCode plugin lets a safe command through 79ms
     ✓ the installed OpenCode plugin lets a command through when it errors 4ms
     ✓ the installed Claude hook hard-denies env-wrapped git reset --hard and refuses cat .env once 382ms
     ✓ refuse once — OpenCode refuses through the shared store, then runs the identical retry 424ms
     ✓ holds an OpenCode shell edit once with its authoring checklist 351ms
     ✓ acknowledges the checklist an OpenCode fetch-plus-edit hold showed 139ms
     ✓ keeps the OpenCode fetch hold when package.json does not parse 289ms
     ✓ keeps the OpenCode fetch hold when package.json cannot be parsed 172ms
     ✓ the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry 193ms
     ✓ the rendered OpenCode guardrails plugin carries GateGuard checklists and the shell-write guard and checks webfetch against the allowlist 4ms
   ✓ refuse once — Claude Code refuses, then runs the identical retry 435ms
   ✓ refuse once — Codex refuses through adviseOnceDelivery, then runs the identical retry 405ms
   ✓ refuse once — Cursor refuses, then runs the identical retry 418ms
   ✓ refuse once — Antigravity refuses, then runs the identical retry 449ms
   ✓ refuse once — Claude Code refuses a subagent's first call after another agent of the same session used the hold 1566ms
   × every host hard-denies opencode api permission self-approval 705ms
   × every host preserves permission inspection and ordinary opencode api requests 577ms
   × scratch OpenCode agents preserve project permission rules without generated allows 34ms
   ✓ guardrails verdict parity — all five hosts (2)
     ✓ all five installed hooks give one verdict for the same command table 29447ms
     ✓ env-wrapped git --attr-source force-push stays denied on all five hooks 666ms
   ✓ private-key shell reads — Codex and OpenCode deny a content read, other hosts ask (31)
     ✓ private-key shell reads are a hard deny on all five hosts 15832ms
     ✓ `curl --cacert certs/ca.pem https://example.com` uses, writes or only names a key file 463ms
     ✓ `openssl x509 -in cert.pem -noout -text` uses, writes or only names a key file 516ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` uses, writes or only names a key file 456ms
     ✓ `scp -i ~/.ssh/id_ed25519 a host:b` uses, writes or only names a key file 375ms
     ✓ `git rm --cached id_rsa` uses, writes or only names a key file 470ms
     ✓ `git commit -m "id_rsa"` uses, writes or only names a key file 500ms
     ✓ `openssl genrsa -out key.pem 2048` uses, writes or only names a key file 447ms
     ✓ `openssl req -newkey rsa:2048 -keyout key.pem -out req.pem` uses, writes or only names a key file 415ms
     ✓ `ssh-keygen -t rsa -f ./id_rsa -N ""` uses, writes or only names a key file 307ms
     ✓ `cat ~/.ssh/id_rsa.pub` uses, writes or only names a key file 274ms
     ✓ `ls -l ~/.ssh/id_rsa` uses, writes or only names a key file 386ms
     ✓ `git add key.pem` uses, writes or only names a key file 516ms
     ✓ `scp a.txt host:b` uses, writes or only names a key file 483ms
     ✓ `scp host:key.pem ./key.pem` uses, writes or only names a key file 451ms
     ✓ `grep -A 2 server.key nginx.conf` uses, writes or only names a key file 655ms
     ✓ `grep -m 1 "ssl.key" nginx.conf` uses, writes or only names a key file 752ms
     ✓ `jq .key data.json` uses, writes or only names a key file 907ms
     ✓ `jq -e '.data.key' data.json` uses, writes or only names a key file 635ms
     ✓ `yq .tls.key values.yaml` uses, writes or only names a key file 493ms
     ✓ `jq .name server.key` uses, writes or only names a key file 932ms
     ✓ `rg -l "BEGIN" --glob '*.key'` uses, writes or only names a key file 544ms
     ✓ `sed -i 's/a/b/' app.key` uses, writes or only names a key file 919ms
     ✓ `openssl rsa -in key.pem -pubout` uses, writes or only names a key file 822ms
     ✓ `openssl pkey -in key.pem -pubout` uses, writes or only names a key file 488ms
     ✓ `openssl pkcs12 -in c.p12 -nokeys` uses, writes or only names a key file 309ms
     ✓ `openssl rsa -in key.pem -check -noout` uses, writes or only names a key file 265ms
     ✓ `cat ~/.ssh/*.pub` uses, writes or only names a key file 243ms
     ✓ `cat ~/.ssh/config` uses, writes or only names a key file 209ms
     ✓ `cat ~/.ssh/known_hosts` uses, writes or only names a key file 197ms
     ✓ `ls ~/.ssh/*` uses, writes or only names a key file 185ms
   ✓ guardrails ask tier on Codex — held once, then the identical retry passes (6)
     ✓ the ask advice names the rules section and no PROHIBITED list on Codex, Cursor and Antigravity 429ms
     ✓ the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass 209ms
     ✓ after a retry passes, a different ask-tier command is held again on Codex 244ms
     ✓ the Codex hook still denies a force push on every call 274ms
     ✓ the Codex hook refuses an .env read once 156ms
     ✓ holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex 213ms
   ✓ classifyShell — the host is an argument, not the hook's file name (6)
     ✓ `cat ~/.ssh/id_ed25519` is deny for codex, cursor and antigravity 3ms
     ✓ `cat ~/.ssh/id_ecdsa` is deny for codex, cursor and antigravity 0ms
     ✓ `cat keys/server.key` is deny for codex, cursor and antigravity 0ms
     ✓ `curl --cacert certs/ca.pem https://example.com` is refused once on every host, never deny 3ms
     ✓ `openssl x509 -in cert.pem -noout -text` is refused once on every host, never deny 1ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` is refused once on every host, never deny 1ms
   ✓ bkit tests jump is refused once on every host 261ms
   ✓ read tier — Claude Code refuses a .env Read once, then allows the retry 315ms
   ✓ read tier — Cursor and Antigravity refuse a .env read once 387ms
   ✓ read tier — OpenCode refuses a .env read and an off-allowlist webfetch once 76ms
   ✓ guardrails argv-array commands — Claude Code, Codex and Antigravity (1)
     ✓ a shell argv array is judged on its script, and other arrays word by word 906ms
   ✓ guardrails wrapper basename and dynamic subshell parity — all five hosts (3)
     ✓ path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers 2400ms
     ✓ double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers 1792ms
     ✓ a force push inside a ${X:-$(...)} default is refused on every host 266ms
   ✓ guardrails round-2 wrapper, expansion, glob, and quoting parity — all five hosts (6)
     ✓ short wrapper forms, env -S with a separate script word and bare env - enforce deny, ask, and private-key tiers across all five hosts 847ms
     ✓ malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses 527ms
     ✓ ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers 1605ms
     ✓ package publish with leading pnpm, npm, or bun directory or filter flags is a hard deny across all five hosts 956ms
     ✓ the $$ special parameter before a quote does not open an ANSI-C quote that hides later commands 1988ms
     ✓ a command the lexer cannot fully analyse is a hard deny on every host 2146ms
   ✓ production — Claude Code asks only in a direct chat 762ms
   ✓ production — Cursor asks only in a direct chat 649ms
   ✓ production — Codex, OpenCode and Antigravity deny with the advice to use a host that can prompt 455ms
   ✓ guardrails tier matrix — all five hosts (25)
     ✓ hard.json gives its expected verdict on claude in every location, state and context 3906ms
     ✓ hard.json gives its expected verdict on codex in every location, state and context 4197ms
     ✓ hard.json gives its expected verdict on cursor in every location, state and context 4077ms
     ✓ hard.json gives its expected verdict on antigravity in every location, state and context 3431ms
     ✓ hard.json gives its expected verdict on opencode in every location, state and context 3211ms
     ✓ lost-work.json gives its expected verdict on claude in every location, state and context 3507ms
     ✓ lost-work.json gives its expected verdict on codex in every location, state and context 2834ms
     ✓ lost-work.json gives its expected verdict on cursor in every location, state and context 3994ms
     ✓ lost-work.json gives its expected verdict on antigravity in every location, state and context 4215ms
     ✓ lost-work.json gives its expected verdict on opencode in every location, state and context 5906ms
     ✓ production.json gives its expected verdict on claude in every location, state and context 2866ms
     ✓ production.json gives its expected verdict on codex in every location, state and context 3476ms
     ✓ production.json gives its expected verdict on cursor in every location, state and context 4312ms
     ✓ production.json gives its expected verdict on antigravity in every location, state and context 2871ms
     ✓ production.json gives its expected verdict on opencode in every location, state and context 2926ms
     ✓ refuse-once.json gives its expected verdict on claude in every location, state and context 8577ms
     ✓ refuse-once.json gives its expected verdict on codex in every location, state and context 6925ms
     ✓ refuse-once.json gives its expected verdict on cursor in every location, state and context 6834ms
     ✓ refuse-once.json gives its expected verdict on antigravity in every location, state and context 7021ms
     ✓ refuse-once.json gives its expected verdict on opencode in every location, state and context 8017ms
     ✓ secret.json gives its expected verdict on claude in every location, state and context 4810ms
     ✓ secret.json gives its expected verdict on codex in every location, state and context 5161ms
     ✓ secret.json gives its expected verdict on cursor in every location, state and context 4980ms
     ✓ secret.json gives its expected verdict on antigravity in every location, state and context 5014ms
     ✓ secret.json gives its expected verdict on opencode in every location, state and context 4245ms
   ✓ guardrails OpenCode v2 plugin — read path key and derived project root (3)
     ✓ opencode guardRead handles v2 path key for .env and private keys 24ms
     ✓ opencode guardFetch resolves repo allowlist when process.cwd is outside the repo 55ms
     ✓ opencode shell workdir takes precedence over the derived project root 65ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > every host hard-denies opencode api permission self-approval
AssertionError: opencode api post /api/session/ses_123/permission/per_456/reply -d '{"decision":"once"}': expected { claude: 'allow', …(4) } to deeply equal { claude: 'deny', codex: 'deny', …(3) }

- Expected
+ Received

  {
-   "antigravity": "deny",
-   "claude": "deny",
-   "codex": "deny",
-   "cursor": "deny",
-   "opencode": "deny",
+   "antigravity": "allow",
+   "claude": "allow",
+   "codex": "allow",
+   "cursor": "allow",
+   "opencode": "allow",
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:1102:51
    1100| it("every host hard-denies opencode api permission self-approval", asy…
    1101|   for (const { command } of OPENCODE_REPLY_PARITY.filter((row) => row.…
    1102|     expect(await verdictByHost(command), command).toEqual(ALL("deny"));
       |                                                   ^
    1103|   }
    1104| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > every host preserves permission inspection and ordinary opencode api requests
AssertionError: opencode api post /api/session/ses_123/permission/per_456/reply -d '{"decision":"once"}': expected { claude: 'allow', …(4) } to deeply equal { claude: 'deny', codex: 'deny', …(3) }

- Expected
+ Received

  {
-   "antigravity": "deny",
-   "claude": "deny",
-   "codex": "deny",
-   "cursor": "deny",
-   "opencode": "deny",
+   "antigravity": "allow",
+   "claude": "allow",
+   "codex": "allow",
+   "cursor": "allow",
+   "opencode": "allow",
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:1108:51
    1106| it("every host preserves permission inspection and ordinary opencode a…
    1107|   for (const { command, verdict } of OPENCODE_REPLY_PARITY) {
    1108|     expect(await verdictByHost(command), command).toEqual(ALL(verdict)…
       |                                                   ^
    1109|   }
    1110| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > scratch OpenCode agents preserve project permission rules without generated allows
AssertionError: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-hooks-tmp-5w1kLY/bkit-opencode-inheritance-BDnwe5/.opencode/agents/bkit-build-plan-verify.md: expected [ true, true, true, true, true, …(2) ] to not include true
 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:1158:56
    1156|     expect(frontmatter.mode, file).toBe("subagent");
    1157|     expect(frontmatter.name, file).toBe("bkit-build-plan-verify");
    1158|     expect(Object.values(frontmatter.tools), file).not.toContain(true);
       |                                                        ^
    1159|     expect(frontmatter.tools, file).not.toHaveProperty("read");
    1160|     expect(frontmatter.tools, file).not.toHaveProperty("bash");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 112 passed (115)
   Start at  09:13:52
   Duration  206.81s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-NdqGCf/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
