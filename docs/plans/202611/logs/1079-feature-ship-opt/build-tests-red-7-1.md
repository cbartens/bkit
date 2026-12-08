Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 7, attempt 1

Plan: `docs/plans/202611/1079-feature-ship-opt-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 24 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "resolved migration repeats with identical repository bytes" | taken-over | taken over from TASK 8 and passing after its rewrite: changed hands, not proven failing |
| 25 | `.bkit/core/engine/commands/install/install.integration.test.ts` "built package upgrade preserves customised maps and form copies" | taken-over | taken over from TASK 12 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/install/upgrade.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/install/upgrade.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/install/upgrade.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/install/upgrade.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > does not silently overwrite consumer drift in --non-interactive mode
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > conflict list has relPath and both content versions for AI-actionable diff
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] upgrade: .claude/agents/bkit-test.md

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitignore — consumer secret-protection rules survive; bkit block is updated (the #129 case)
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitattributes — consumer custom attributes outside the block survive
[bkit-upgrade] upgrade (merge): .gitattributes

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > docs/*.md — consumer prose AFTER bkit:end survives even with NO manifest entry (content-detected)
[bkit-upgrade] upgrade (merge): docs/testing.md

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > dest has NO bkit markers — block is appended at EOF, all consumer content preserved
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer keys (json deep-merge) > .claude/settings.json — consumer mcpServers survives; bkit keys merged in (the #129 case)
[bkit-upgrade] upgrade (merge): .claude/settings.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade is idempotent for block-merge formats > records the merged on-disk hash and skips on the second run
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade of an owned whole-file candidate > auto-updates when there is no consumer drift
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade of an owned whole-file candidate > honors contentOverride — writes rendered content, never the raw template
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade substitutes template tokens (#129 §2) > seeds an absent byte-equal file with {{DEFAULT_BRANCH}} resolved, not literal
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (93 tests) 78262ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 305ms
     ✓ install --claude does not write Serena or graphify examples 383ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 811ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 803ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 799ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 1367ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 1361ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 1387ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 1231ms
     ✓ an adopted copy of every template survives upgrade and check 1432ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 1361ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 1348ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 477ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 1789ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 1125ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 766ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 1075ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 1560ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 1075ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 1051ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 1761ms
     ✓ branded script migration is idempotent and dry-run writes nothing 1669ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 1244ms
     ✓ a dry-run hook and CI token migration writes nothing 597ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 1470ms
     ✓ a second check-name migration writes nothing 1359ms
     ✓ a dry-run check-name migration writes and moves nothing 702ms
     ✓ a second Vale migration and a dry run write nothing 1525ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 1148ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 1039ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 1205ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 876ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 791ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 792ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 772ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 767ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 762ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 755ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 909ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 1065ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 1076ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 613ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ starts the package runner for the install and the re-exec 600ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 1126ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 1260ms
     ✓ migrates legacy ownership without changing project text or core ownership 1564ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 1112ms
     ✓ previews project document migration without mutating the checkout 643ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 1120ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 800ms
     ✓ upgrade names the missing root lint-staged config with the copy command 788ms
     ✓ install names the missing root lint-staged config under its own log prefix 751ms
     ✓ check names the missing root lint-staged config under its own log prefix 709ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 648ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 818ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 793ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 791ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 749ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 1444ms
     ✓ upgrade names each retired entry it removed 737ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 665ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 1408ms
     ✓ upgrade over a contained settings file changes only the retired line 755ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 601ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (1)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 1066ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 1105ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 1059ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 4058ms
     ✓ area migration runs with no tracker and with adoption declined 2155ms
     ✓ customised local guides forms and project rules survive upgrade 1149ms
     ✓ resolved migration repeats with identical repository bytes 1499ms

 Test Files  1 passed (1)
      Tests  93 passed (93)
   Start at  17:10:11
   Duration  78.44s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-NhuLZX/junit.xml
```

## Lint output — `.bkit/core/engine/commands/install/install.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/install/install.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/install/install.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/install/install.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt

 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (72 tests) 32106ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 369ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 458ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 699ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 345ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 359ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 383ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 390ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 376ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 381ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 372ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --tracker=jira --codex --auto=codex exits 0 and records codex 360ms
     ✓ --tracker=github --auto=cursor exits 0 and records cursor 336ms
     ✓ --tracker=github --opencode --auto=opencode in one run exits 0 and records opencode 366ms
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 334ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 354ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 357ms
     ✓ `bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor 356ms
     ✓ `bkit check` after a --cursor-only install reports no drift (no false .claude drift) 672ms
     ✓ `bkit install --tracker=github` alone switches the tracker on every installed host 1071ms
     ✓ `bkit install --tracker=linear` alone switches the tracker on every installed host 1083ms
     ✓ `bkit install --tracker=jira` alone switches the tracker on every installed host 1075ms
     ✓ `bkit install --claude --tracker=github` also re-renders the installed cursor host 1041ms
   ✓ opencodeProviders persist block — sequential installs (issue #281 Task 2) (1)
     ✓ two sequential installs: opencodeProviders = both, opencodeProvider = second 686ms
   ✓ T10 — claudeAllowDerived survives a real install (1)
     ✓ records the resolved grant set, then updates it when allowed-domains shrinks 1010ms
   ✓ Scenario — Codex + Antigravity install side by side without conflict (#534) (6)
     ✓ combined `--codex --antigravity`: skills at separate paths, check green, advisory fires 703ms
     ✓ separate `--antigravity` then `--codex`: both land at their own paths, check green 1042ms
     ✓ separate `--codex` then `--antigravity`: both land at their own paths, check green 1014ms
     ✓ a --codex install reports the private-key and .env shell-read protection status 358ms
     ✓ a --codex install tells the reader how to act on the private-key status 367ms
     ✓ the codex-setup private-key action is self-contained in a fresh consumer 353ms
   ✓ Scenario — tracker switch and active opencode provider removal leave check green (7)
     ✓ --tracker=linear then --tracker=github removes the first MCP entry everywhere 1114ms
     ✓ --tracker=jira then --tracker=github removes the first MCP entry everywhere 1119ms
     ✓ --tracker=linear then --tracker=jira removes the first MCP entry everywhere 1106ms
     ✓ --tracker=jira then --tracker=linear removes the first MCP entry everywhere 1124ms
     ✓ a linear entry the consumer edited survives the switch, with a warning 693ms
     ✓ a jira entry the consumer edited survives the switch, with a warning 685ms
     ✓ uninstall --opencode=<active> re-renders the agents to the remaining provider 1159ms
   ✓ 5.x package.json layout — the tracker survives the first re-render (1)
     ✓ bkit install on the flat bkit.issueTracker layout renders the tracker and check passes 1006ms
   ✓ #864 — project document starters and their index (4)
     ✓ ships ten optional document starters on fresh install 687ms
     ✓ preserves the contents of a legacy managed document when reinstalling 720ms
     ✓ registers an adopted starter without duplicating project rows 1064ms
     ✓ preserves indexed equivalents and warns about unsafe registration paths 1074ms
   ✓ #1079 — built package footprint for the guide, area map and form starters (3)
     ✓ built package installs the guide canonical map and three renamed form starters 544ms
     ✓ built package upgrade preserves customised maps and form copies 624ms
     ✓ built package reinstall preserves host tracker and guide choices 740ms

 Test Files  1 passed (1)
      Tests  72 passed (72)
   Start at  17:11:30
   Duration  32.28s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Boegwd/junit.xml
```
