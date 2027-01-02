Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 3

Plan: `docs/plans/202612/1287-opencode-subagents-override-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/render/hosts.test.ts` "opencodeToolsBlock disables write and edit only when both are omitted" | red | failure: tools: [Read, Grep, Glob, Bash, WebFetch, WebSearch, Write]: expected 'tools:\n edit: false\n' to be '' // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/render/hosts.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/render/hosts.test.ts

```

## Runner output — `.bkit/core/engine/render/hosts.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/render/hosts.test.ts


 RUN  v5.1.2 /home/user/bkit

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

 ❯ .bkit/core/engine/render/hosts.test.ts (166 tests | 2 failed) 151ms
   ✓ renders column-zero skill read examples and scoped read instructions for every build writer 8ms
   ✓ renders build skill-mapping and SKILL — read instructions across all five hosts 2ms
   ✓ disabled candidate verifier rendering (3)
     ✓ production full contract remains in every rendered verifier 5ms
     ✓ candidate instructions retain exact source-revision evidence 4ms
     ✓ generated candidate instructions retain mandatory full recovery 4ms
   ✓ rewrites both normal and raised agent tokens on a Subagent line across Cursor, OpenCode, and Antigravity 1ms
   ✓ rewrites every normal and raised agent token on exit-11 re-ask invoke lines across Cursor, OpenCode, and Antigravity 0ms
   ✓ rewritePromptFrontmatter rejects line breaks and treats dollar replacement tokens literally 2ms
   ✓ applyCodexAgent (7)
     ✓ emits every field Codex requires 1ms
     ✓ maps effort through the Codex column — max ceilings out at xhigh 0ms
     ✓ does NOT emit tools — Codex has no per-agent allowlist (openai/codex#6049) 0ms
     ✓ model pin is bare — Codex names its gateway in [model_providers], not the pin 0ms
     ✓ survives a body containing a triple-quote run without truncating 0ms
     ✓ escapes backslashes before quote runs, not after 0ms
     ✓ escapes quotes and backslashes in single-line values 0ms
   ✓ applyCodexSkill (6)
     ✓ adds the name Codex requires and keeps the description 0ms
     ✓ keeps a workflow body with no subagent calls verbatim 0ms
     ✓ supplies frontmatter when the workflow has none 0ms
     ✓ rewrites `Agent` tool calls to `spawn_agent` with fork_turns none and adds protocol rule 0ms
     ✓ rewrites every shipped phase workflow that spawns helpers 13ms
     ✓ leaves bkit-auto free of spawn_agent and Subagent spawns 0ms
   ✓ T1 — command frontmatter → description line (5)
     ✓ replaces leading --- block with the description as a plain first line 0ms
     ✓ replaces multi-line frontmatter with the description as a plain first line 0ms
     ✓ leaves content without frontmatter unchanged 0ms
     ✓ falls back to a plain strip when frontmatter has no description 0ms
     ✓ preserves trailing newline after replacing 0ms
   ✓ T2 — command body rewrites (12)
     ✓ rewrites `Agent` tool → `Task` tool 0ms
     ✓ rewrites 'using `Agent` tool' 0ms
     ✓ rewrites @name → /name ONLY on **Subagent:** lines 0ms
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
     ✓ drops Claude-only fields: permissionMode, maxTurns, is_background, readonly (keeps remapped effort) 0ms
     ✓ preserves inline tools list `[Read, Grep]` verbatim 0ms
     ✓ omits tools field when canonical has none 0ms
     ✓ does NOT emit readonly: in Phase A 0ms
     ✓ emits Cursor model from lookup 0ms
     ✓ preserves multi-line YAML description verbatim 0ms
     ✓ preserves subagent body unchanged 0ms
     ✓ exits non-zero when model lookup missing for name 2ms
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
   ✓ opencodeToolsBlock emits false for omitted built-in tools and never emits true 1ms
   × opencodeToolsBlock disables write and edit only when both are omitted 7ms
   ✓ applyOpencodeAgent omits tools block when all built-in tools are declared 1ms
   ❯ applyOpencodeAgent (16)
     ✓ emits mode: subagent, name, description, model 0ms
     ✓ converts Claude tools array to omitted OpenCode built-ins with lowercase names 0ms
     ✓ leaves declared MCP tools inherited without generated grants 0ms
     ✓ maps effort: medium → variant: max (OpenCode column ceilings out) 0ms
     ✓ maps effort: high → variant: max 0ms
     ✓ maps effort: xhigh → variant: max 0ms
     ✓ maps effort: low → variant: none 0ms
     ✓ maps effort: max → variant: max 0ms
     ✓ omits the variant on the ollama gateway — its provider exposes no model variants 0ms
     ✓ opencode provider column: medium/high/xhigh → variant max, low → none 0ms
     ✓ drops Claude-only fields: permissionMode, maxTurns, is_background, readonly 0ms
     × rewrites the tools block to opencode's object map (not the Claude array) 2ms
     ✓ preserves agent body unchanged 0ms
     ✓ exits non-zero when model lookup missing for name 1ms
     ✓ exits non-zero when frontmatter is missing the `name` field 0ms
     ✓ returns content unchanged when there is no frontmatter 0ms
   ✓ #386: line 1 of a rendered command is a description, never the marker (13)
     ✓ covers the whole workflow corpus 0ms
     ✓ cursor: bkit-auto.md 1ms
     ✓ opencode: bkit-auto.md 0ms
     ✓ cursor: bkit-build.md 3ms
     ✓ opencode: bkit-build.md 3ms
     ✓ cursor: bkit-debug.md 2ms
     ✓ opencode: bkit-debug.md 2ms
     ✓ cursor: bkit-design.md 2ms
     ✓ opencode: bkit-design.md 1ms
     ✓ cursor: bkit-plan.md 1ms
     ✓ opencode: bkit-plan.md 1ms
     ✓ cursor: bkit-ship.md 2ms
     ✓ opencode: bkit-ship.md 3ms
   ✓ workflow progress narration (12)
     ✓ preserves the progress contract across hosts: bkit-auto.md 0ms
     ✓ preserves the progress contract across hosts: bkit-build.md 1ms
     ✓ retains explicit first-step gates: bkit-build.md 0ms
     ✓ preserves the progress contract across hosts: bkit-debug.md 1ms
     ✓ retains explicit first-step gates: bkit-debug.md 0ms
     ✓ preserves the progress contract across hosts: bkit-design.md 0ms
     ✓ retains explicit first-step gates: bkit-design.md 0ms
     ✓ preserves the progress contract across hosts: bkit-plan.md 0ms
     ✓ retains explicit first-step gates: bkit-plan.md 0ms
     ✓ preserves the progress contract across hosts: bkit-ship.md 1ms
     ✓ retains explicit first-step gates: bkit-ship.md 0ms
     ✓ retains explicit rowless ship gates 0ms
   ✓ antigravityToolsBlock (4)
     ✓ maps Claude tool names to Antigravity's vocabulary, keeping list shape 0ms
     ✓ maps Grep/Glob and the web tools 0ms
     ✓ keeps MCP tool spelling unchanged 0ms
     ✓ supports the inline array form and returns '' for no tools 0ms
   ✓ applyAntigravityPrompt (4)
     ✓ emits name, description, bare Google model and mapped tools 0ms
     ✓ maps effort through the Antigravity column — xhigh and max ceiling at xhigh 0ms
     ✓ exits non-zero when the Google model lookup is missing 1ms
     ✓ returns content unchanged when there is no frontmatter 0ms
   ✓ applyAntigravityToolRewrites (13)
     ✓ respells `Agent` to the Subagent spawns route and `Skill` to reading the plugin skill 0ms
     ✓ resolves **Subagent:** @name to the plugin prompt file via the Subagent spawns route 0ms
     ✓ Antigravity dispatch preserves the effective role pin through fresh spawns and retries 1ms
     ✓ injects Subagent spawns and Shell cwd protocol bullets into workflows that spawn subagents 0ms
     ✓ rewrites the persistent-cwd Worktrees clause to match Antigravity fresh-shell run_command 0ms
     ✓ leaves @name in body prose untouched and does not inject subagent protocol when no Agent tool exists 0ms
     ✓ documents swarm 24-char name cap and reactive wait in ANTIGRAVITY_SUBAGENT_PROTOCOL 0ms
     ✓ the Antigravity instructions check the model list first 1ms
     ✓ an Antigravity model that is not offered follows the recorded route 1ms
     ✓ an unreadable Antigravity model list starts the helper as today 0ms
     ✓ rewrites subagent worktree cd, standalone ship cd, retry @bkit-* refs, and bkit-auto in-session execution 16ms
     ✓ rewrites bkit-debug Step 2 stateful cd and prefixes worktree cd on workflows start 12ms
     ✓ prefixes worktree cd onto bkit-ship workflows start block 6ms
   ✓ applyAntigravitySkill (5)
     ✓ adds name, keeps the description and rewrites invocations in the body 0ms
     ✓ supplies frontmatter when the workflow has none 0ms
     ✓ opens a skill over the loader limit with a read-in-full line naming its last section 1ms
     ✓ measures the loader limit in bytes and leaves a shorter skill unchanged 0ms
     ✓ gives a rendered skill of 24,001 bytes the read-in-full line, and one of 24,000 bytes none 1ms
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
     ✓ no shipped bkit prompt source contains autoCompactWindow 2ms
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
     ✓ keeps Workflows / commands rule host-neutral across rules template and instructions store 5ms
   ✓ the hand-written OpenCode release agents disable what their Claude masters omit 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/render/hosts.test.ts > opencodeToolsBlock disables write and edit only when both are omitted
AssertionError: tools: [Read, Grep, Glob, Bash, WebFetch, WebSearch, Write]: expected 'tools:\n  edit: false\n' to be '' // Object.is equality

- Expected
+ Received

+ tools:
+   edit: false
+

 ❯ .bkit/core/engine/render/hosts.test.ts:883:52
    881|   ] as const) {
    882|     const declared = `tools: [${[...others, ...fileTools].join(", ")}]…
    883|     expect(opencodeToolsBlock(declared), declared).toBe(expected);
       |                                                    ^
    884|   }
    885| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > rewrites the tools block to opencode's object map (not the Claude array)
AssertionError: expected '---\nmode: subagent\nname: build-plan…' not to match /^\s+(?:read|write|edit|bash):|:\s*tr…/m

- Expected:
/^\s+(?:read|write|edit|bash):|:\s*true\b/m

+ Received:
"---
mode: subagent
name: build-plan
description: desc
model: ollama/qwen2.5:7b
tools:
  write: false
  grep: false
  glob: false
  webfetch: false
  websearch: false
---
Body.
"

 ❯ .bkit/core/engine/render/hosts.test.ts:1046:24
    1044|     expect(result).toContain("  grep: false\n  glob: false\n");
    1045|     expect(result).toContain("  webfetch: false\n  websearch: false\n"…
    1046|     expect(result).not.toMatch(/^\s+(?:read|write|edit|bash):|:\s*true…
       |                        ^
    1047|     expect(result).not.toContain("- Read");
    1048|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 164 passed (166)
   Start at  12:02:34
   Duration  527ms (tests 39%, import 30%, transform 24%, setup 6%, worker 1%)

JUNIT report written to /tmp/bkit-test-report-dK2kUP/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
