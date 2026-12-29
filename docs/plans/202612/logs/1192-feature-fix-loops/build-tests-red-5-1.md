Enforced: true
Red: 2
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1192-feature-fix-loops-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 20 | `.bkit/core/engine/render/models.test.ts` "parseRaisedSubagents rejects path-traversing, non-bkit, or base-colliding raised agent names" | red | failure: expected rejection for raised agent name "../escape": expected [Function] to throw an error |
| 20 | `.bkit/core/engine/render/hosts.test.ts` "rewritePromptFrontmatter rejects line breaks and treats dollar replacement tokens literally" | red | failure: LF in name: expected [Function] to throw an error |
| 21 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds" | passed-accepted | passes; accepted by the tests step: Task 14 in Group 3 already updated .bkit/core/workflows/bkit-debug.md lines 157 and 167 to clear LOOP_RECOMMENDED alongside LOOP_ROUTINE before error fallback and restrict LOOP_ASK = false auto-continue to LOOP_POINT = fix with LOOP_LIMIT != true |

## Gaps

None.

## Lint output — `.bkit/core/engine/render/models.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/render/models.test.ts

Found 0 warnings and 0 errors.
Finished in 299ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/render/models.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/render/models.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops

 ❯ .bkit/core/engine/render/models.test.ts (46 tests | 1 failed) 185ms
   ✓ parseRaisedSubagents resolves gaps-remediate and diagnose raised pins from prompts.md and steps up effort when normal and raised pins would otherwise match 36ms
   ✓ parseRaisedSubagents fails loudly when raised section or source agent pin is missing 21ms
   × parseRaisedSubagents rejects path-traversing, non-bkit, or base-colliding raised agent names 18ms
   ✓ extendLookupsWithRaised writes no variant for ollama raised twins 8ms
   ✓ extendLookupsWithRaised resolves effort and clamping against direct raised Model Overrides 11ms
   ✓ parseModelLookup (6)
     ✓ pairs all 27 Opus roles with Astra and all 13 Sonnet roles with Sol 3ms
     ✓ parses one row per agent file in .bkit/prompts/ 2ms
     ✓ all .bkit/prompts/ files have a lookup row 15ms
     ✓ parses model lookup from inline table string 2ms
     ✓ strips backticks from model values (table cells use backtick-wrapped values) 1ms
     ✓ all parsed model values have no backticks 1ms
   ✓ parseEffortMap (5)
     ✓ parses Default | Claude | Cursor | OpenCode 0ms
     ✓ effort columns are keyed on program, not gateway 0ms
     ✓ a gateway key is rejected — the axes must not be mixed 1ms
     ✓ opencode columns ceiling out above low (never below the Default rung) 0ms
     ✓ Claude / Cursor columns are identity with Default 0ms
   ✓ buildOpencodeModelLookup — default column reader (5)
     ✓ parses one row per agent file in .bkit/prompts/ 2ms
     ✓ all .bkit/prompts/ files have an opencode model entry 8ms
     ✓ count matches parseModelLookup count (same catalog) 2ms
     ✓ parses the provider model column from inline table string 1ms
     ✓ all parsed opencode model values have no backticks 4ms
   ✓ buildOpencodeModelLookup — per-provider model resolution (9)
     ✓ openrouter: v4.1-flash-1214 opus+sonnet, glm-5.3-flash haiku, gpt-6.2-sol key gates 1ms
     ✓ openrouter: key gates are gpt-6.2-sol; kimi-k3 and frozen v4-pro slugs stay off the column 1ms
     ✓ openrouter: no Claude model is pinned in the column 2ms
     ✓ ollama (cloud): deepseek-v4.1-flash:1214 on every tier and the key gates 1ms
     ✓ every allowlisted provider ships a curated column 3ms
     ✓ openai (the Codex gateway) ships a column even though it is not an opencode provider 1ms
     ✓ unknown provider throws — no column, no substitute 0ms
     ✓ opencode-zen: curated OpenCode Zen column (opencode/<id> — models.dev built-in id) 3ms
     ✓ opencode-go: curated OpenCode Go column (deepseek-v4.1-flash / gemini-4-argon) 2ms
   ✓ model overrides (consumer-owned, below bkit:end) (8)
     ✓ parses override rows; ignores header + separator 1ms
     ✓ ignores override rows inside the managed block (only below bkit:end counts) 1ms
     ✓ a bkit:end quoted in prose inside the managed block does not open the override region 1ms
     ✓ parseModelOverrides rejects control characters in model overrides and stops at the next heading 6ms
     ✓ returns [] when file/section absent 0ms
     ✓ applies only matching-provider rows to known agents (in place) 1ms
     ✓ unknown agent override reported 1ms
     ✓ provider key is matched case-insensitively and does not cross providers 1ms
   ✓ parseModelLookupForColumn regression — header-addressed (2)
     ✓ cursor column resolves to the same values as parseModelLookup (no positional shift) 2ms
     ✓ returns a different set of values for 'opencode model' vs 'Cursor model' 2ms
   ✓ opencodeProviderId — bkit key → opencode-side provider id (4)
     ✓ passes through custom providers (key === opencode id) 0ms
     ✓ opencode-zen CLI key maps to built-in gateway id 'opencode' (models.dev) 0ms
     ✓ opencode-go CLI key maps to built-in gateway id 'opencode-go' 0ms
     ✓ passes through an unknown key unchanged (defensive) 0ms
   ✓ configuredModel — the installed agent file's model and effort (2)
     ✓ configuredModel reads each host's installed agent model and effort, and returns null for a missing or unreadable file without exiting, logging only the unreadable one 9ms
     ✓ configuredModel reads OpenCode variant and Codex model_reasoning_effort as the effort 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/render/models.test.ts > parseRaisedSubagents rejects path-traversing, non-bkit, or base-colliding raised agent names
AssertionError: expected rejection for raised agent name "../escape": expected [Function] to throw an error
 ❯ .bkit/core/engine/render/models.test.ts:261:9
    259|         () => parseRaisedSubagents(writeWithRaised(`bad-${index}`, rai…
    260|         `expected rejection for raised agent name "${raisedName}"`,
    261|       ).toThrow();
       |         ^
    262|     }
    263|   } finally {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 45 passed (46)
   Start at  23:42:25
   Duration  714ms (tests 63%, setup 15%, transform 13%, import 7%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-UAUbNJ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/render/hosts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/render/hosts.test.ts

Found 0 warnings and 0 errors.
Finished in 264ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/render/hosts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/render/hosts.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops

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

 ❯ .bkit/core/engine/render/hosts.test.ts (153 tests | 1 failed) 185ms
   ✓ renders column-zero skill read examples and scoped read instructions for every build writer 12ms
   ✓ renders build skill-mapping and SKILL — read instructions across all five hosts 3ms
   ✓ rewrites both normal and raised agent tokens on a Subagent line across Cursor, OpenCode, and Antigravity 1ms
   ✓ rewrites every normal and raised agent token on exit-11 re-ask invoke lines across Cursor, OpenCode, and Antigravity 1ms
   × rewritePromptFrontmatter rejects line breaks and treats dollar replacement tokens literally 10ms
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
     ✓ supplies frontmatter when the workflow has none 1ms
     ✓ rewrites `Agent` tool calls to `spawn_agent` with fork_turns none and adds protocol rule 0ms
     ✓ rewrites every shipped phase workflow that spawns helpers 21ms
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
   ✓ applyOpencodeAgent (16)
     ✓ emits mode: subagent, name, description, model 1ms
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
     ✓ opencode: bkit-build.md 4ms
     ✓ cursor: bkit-debug.md 3ms
     ✓ opencode: bkit-debug.md 2ms
     ✓ cursor: bkit-design.md 2ms
     ✓ opencode: bkit-design.md 2ms
     ✓ cursor: bkit-plan.md 2ms
     ✓ opencode: bkit-plan.md 2ms
     ✓ cursor: bkit-ship.md 2ms
     ✓ opencode: bkit-ship.md 2ms
   ✓ workflow progress narration (12)
     ✓ preserves the progress contract across hosts: bkit-auto.md 1ms
     ✓ preserves the progress contract across hosts: bkit-build.md 1ms
     ✓ retains explicit first-step gates: bkit-build.md 0ms
     ✓ preserves the progress contract across hosts: bkit-debug.md 1ms
     ✓ retains explicit first-step gates: bkit-debug.md 0ms
     ✓ preserves the progress contract across hosts: bkit-design.md 1ms
     ✓ retains explicit first-step gates: bkit-design.md 0ms
     ✓ preserves the progress contract across hosts: bkit-plan.md 2ms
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
     ✓ exits non-zero when the Google model lookup is missing 2ms
     ✓ returns content unchanged when there is no frontmatter 0ms
   ✓ applyAntigravityToolRewrites (10)
     ✓ respells `Agent` to the Subagent spawns route and `Skill` to reading the plugin skill 0ms
     ✓ resolves **Subagent:** @name to the plugin prompt file via the Subagent spawns route 0ms
     ✓ Antigravity dispatch preserves the effective role pin through fresh spawns and retries 1ms
     ✓ injects Subagent spawns and Shell cwd protocol bullets into workflows that spawn subagents 0ms
     ✓ rewrites the persistent-cwd Worktrees clause to match Antigravity fresh-shell run_command 0ms
     ✓ leaves @name in body prose untouched and does not inject subagent protocol when no Agent tool exists 0ms
     ✓ documents swarm 24-char name cap and reactive wait in ANTIGRAVITY_SUBAGENT_PROTOCOL 0ms
     ✓ rewrites subagent worktree cd, standalone ship cd, retry @bkit-* refs, and bkit-auto in-session execution 24ms
     ✓ rewrites bkit-debug Step 2 stateful cd and prefixes worktree cd on workflows start 19ms
     ✓ prefixes worktree cd onto bkit-ship workflows start block 9ms
   ✓ applyAntigravitySkill (2)
     ✓ adds name, keeps the description and rewrites invocations in the body 0ms
     ✓ supplies frontmatter when the workflow has none 0ms
   ✓ subagent renderers — shared opening (name required, model looked up, exit 1) (12)
     ✓ cursor: a missing `name` exits 1 with the name message 1ms
     ✓ opencode: a missing `name` exits 1 with the name message 0ms
     ✓ codex: a missing `name` exits 1 with the name message 0ms
     ✓ antigravity: a missing `name` exits 1 with the name message 0ms
     ✓ cursor: a missing model exits 1 with the lookup message 1ms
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
     ✓ no shipped bkit prompt source contains autoCompactWindow 5ms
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

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/render/hosts.test.ts > rewritePromptFrontmatter rejects line breaks and treats dollar replacement tokens literally
AssertionError: LF in name: expected [Function] to throw an error
 ❯ .bkit/core/engine/render/hosts.test.ts:239:68
    237|
    238|   for (const { prompt, updates, label } of badInputs) {
    239|     expect(() => rewritePromptFrontmatter(prompt, updates), label).toT…
       |                                                                    ^
    240|   }
    241|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 152 passed (153)
   Start at  23:42:28
   Duration  1.05s (transform 35%, tests 31%, import 25%, setup 7%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-yTL0QL/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

Found 0 warnings and 0 errors.
Finished in 314ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops

 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (445 tests) 956ms

 Test Files  1 passed (1)
      Tests  445 passed (445)
   Start at  23:42:31
   Duration  2.01s (tests 56%, transform 23%, import 19%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-qQttWH/junit.xml
```
