
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/.bkit/providers.md .bkit/providers.md .bkit/version

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1290-guard-hooks-refused build-holistic-gate is waiting for tests (up to 920s), 2nd in line: in use by bkit tests run bkit:gate:changed 1000-build-one-engine build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine (pid 95490, since 10:03:21), last run took 0m3s; run — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1672-feature-receive-daily (pid 30263, since 10:19:42), last run took 14m7s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1290-guard-hooks-refused build-holistic-gate is waiting for tests (still, 1 min so far) (up to 920s), 2nd in line: in use by bkit tests run bkit:gate:changed 1000-build-one-engine build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine (pid 95490, since 10:03:21), last run took 0m3s; run — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1672-feature-receive-daily (pid 30263, since 10:19:42), last run took 14m7s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1290-guard-hooks-refused build-holistic-gate is waiting for tests (still, 2 min so far) (up to 920s), 2nd in line: in use by bkit tests run bkit:gate:changed 1000-build-one-engine build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine (pid 95490, since 10:03:21), last run took 0m3s; run — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1672-feature-receive-daily (pid 30263, since 10:19:42), last run took 14m7s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1290-guard-hooks-refused build-holistic-gate is waiting for tests (still, 3 min so far) (up to 920s), 2nd in line: in use by bkit tests run bkit:gate:changed 1000-build-one-engine build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine (pid 95490, since 10:03:21), last run took 0m3s; run — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1672-feature-receive-daily (pid 30263, since 10:19:42), last run took 14m7s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1290-guard-hooks-refused build-holistic-gate is waiting for tests (still, 4 min so far) (up to 920s), 2nd in line: in use by bkit tests run bkit:gate:changed 1000-build-one-engine build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine (pid 95490, since 10:03:21), last run took 0m3s; run — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1672-feature-receive-daily (pid 30263, since 10:19:42), last run took 14m7s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1290-guard-hooks-refused build-holistic-gate is waiting for tests (still, 5 min so far) (up to 920s), 2nd in line: in use by bkit tests run bkit:gate:changed 1000-build-one-engine build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine (pid 95490, since 10:03:21), last run took 0m3s; run — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1672-feature-receive-daily (pid 30263, since 10:19:42), last run took 14m7s

[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/.bkit/providers.md .bkit/providers.md .bkit/version

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused

No affected test files found, exiting with code 0

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798330926059-24495-b2f55da909b4-fXn0WY/reports/vitest-32781.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/hooks/antigravity-hook-commands.integration.test.ts .bkit/core/engine/audits/hooks/claude-hook-commands.integration.test.ts .bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-cursor.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/readme-models.test.ts .bkit/core/engine/audits/repo/release-workflow.integration.test.ts .bkit/core/engine/audits/repo/release-workflow.test.ts .bkit/core/engine/audits/repo/rules-sync.test.ts .bkit/core/engine/audits/repo/version-hashes.test.ts .bkit/core/engine/audits/templates/auto-route-marker.integration.test.ts .bkit/core/engine/audits/templates/ci-scripts.test.ts .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/audits/templates/compaction-parity.test.ts .bkit/core/engine/audits/templates/context-vercel-block.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/mcp-toolsets.test.ts .bkit/core/engine/audits/templates/secrets-sync.integration.test.ts .bkit/core/engine/audits/templates/template-ci-yml.test.ts .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/templates/workflow-templates.integration.test.ts .bkit/core/engine/audits/workflows/model-presets-parity.test.ts .bkit/core/engine/audits/workflows/prompt-notation.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/auth.test.ts .bkit/core/engine/checks/after/host-permissions.test.ts .bkit/core/engine/checks/after/index.test.ts .bkit/core/engine/checks/after/managed.test.ts .bkit/core/engine/checks/after/tools.test.ts .bkit/core/engine/checks/before/files.integration.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/version.test.ts .bkit/core/engine/checks/tips/catalogue.test.ts .bkit/core/engine/checks/tips/detect.test.ts .bkit/core/engine/cli.test.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/ci/ci.test.ts .bkit/core/engine/commands/ci/pins.test.ts .bkit/core/engine/commands/ci/push-gate.test.ts .bkit/core/engine/commands/comply.integration.test.ts .bkit/core/engine/commands/comply.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/install/check.integration.test.ts .bkit/core/engine/commands/install/doctor.integration.test.ts .bkit/core/engine/commands/install/install.integration.test.ts .bkit/core/engine/commands/install/uninstall.integration.test.ts .bkit/core/engine/commands/install/uninstall.test.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/install/upgrade.test.ts .bkit/core/engine/commands/land.test.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/stats.test.ts .bkit/core/engine/commands/workflow/audit-report.test.ts .bkit/core/engine/commands/workflow/branches-sync.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/plan-versions.test.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/repo.test.ts .bkit/core/engine/commands/workflow/roadmap.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts .bkit/core/engine/commands/workflow/skills.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tracker.integration.test.ts .bkit/core/engine/commands/workflow/tracker.test.ts .bkit/core/engine/commands/workflow/workflows-close.test.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/install/cloud-env.integration.test.ts .bkit/core/engine/install/cloud-env.test.ts .bkit/core/engine/install/managed-block.test.ts .bkit/core/engine/install/manifest.test.ts .bkit/core/engine/install/modules/antigravity.test.ts .bkit/core/engine/install/modules/claude.integration.test.ts .bkit/core/engine/install/modules/claude.test.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.test.ts .bkit/core/engine/install/modules/index.integration.test.ts .bkit/core/engine/install/modules/opencode.test.ts .bkit/core/engine/install/network-allowlist.test.ts .bkit/core/engine/install/payload-links.integration.test.ts .bkit/core/engine/install/placeholders.test.ts .bkit/core/engine/install/template-copies.integration.test.ts .bkit/core/engine/install/template-copies.test.ts .bkit/core/engine/install/template-notes.test.ts .bkit/core/engine/install/version-file.integration.test.ts .bkit/core/engine/install/version-file.test.ts .bkit/core/engine/install/write.integration.test.ts .bkit/core/engine/install/write.test.ts .bkit/core/engine/ledgers/compact.test.ts .bkit/core/engine/ledgers/journal.integration.test.ts .bkit/core/engine/ledgers/status.test.ts .bkit/core/engine/ledgers/telemetry.test.ts .bkit/core/engine/render/hosts.test.ts .bkit/core/engine/render/models.test.ts .bkit/core/engine/render/parts.test.ts .bkit/core/engine/shared/bkit-latest.test.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/dep-updater.test.ts .bkit/core/engine/shared/package-json.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused

stdout | .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
[test] core: .bkit/allowlist.json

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

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] upgrade: .claude/agents/bkit-test.md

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

 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (156 tests) 274477ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .bkit/templates/.husky/pre-push: a delete mixed with an update → gates still run 368ms
     ✓ .bkit/templates/.husky/pre-push: empty stdin → gates still run 353ms
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 516ms
     ✓ .husky/pre-push: empty stdin → gates still run 447ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 382ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 425ms
     ✓ tag delete alongside that tag → still skipped 451ms
     ✓ tag on a commit no origin branch holds → gates run 675ms
     ✓ tag pushed with a branch → gates run 712ms
     ✓ release branch with the files of origin/dev → exits 0 without running a gate 370ms
     ✓ release branch and a tag, both already tested → still skipped 419ms
     ✓ branch with files no origin dev / main tip has → gates run 984ms
     ✓ dev push with the files origin/dev already has → gates run 977ms
     ✓ main push with the files origin/main already has → gates run 925ms
     ✓ no origin dev / main ref fetched → a branch push gates 1003ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 836ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 871ms
   ✓ .husky/pre-push CI-suppressor guard (16)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 1412ms
     ✓ .bkit/templates/.husky/pre-push: the open-PR block names bkit branches push, not a raw git push 1135ms
     ✓ .bkit/templates/.husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 1296ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 1138ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1999ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1805ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 1060ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 1091ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 1145ms
     ✓ .husky/pre-push: the open-PR block names bkit branches push, not a raw git push 1070ms
     ✓ .husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 931ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 1164ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1497ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1202ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 857ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 887ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 461ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 388ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 442ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 549ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 478ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 531ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 372ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 360ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 387ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 510ms
     ✓ .husky/pre-push: a gate fails → no disk prune 546ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 551ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 428ms
     ✓ a stale register stops the push before any gate runs 386ms
     ✓ bkit check fails → the push stops before any gate runs 366ms
     ✓ the dependency audit runs before any gate, when its script is present 446ms
     ✓ no dependency-audit script → skipped, the gates still run 382ms
     ✓ no register script → skipped, the gates still run 365ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 581ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 479ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 605ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 526ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 718ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 592ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 708ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 611ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 412ms
     ✓ branch with no open PR → no check, push goes on 443ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 424ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 683ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 578ms
     ✓ .husky/pre-push: push to a feature branch → the register gate does not run 464ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 711ms
   ✓ .husky/pre-push min push (42)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 4612ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 5568ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 3371ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 8001ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 2748ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 2424ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 2164ms
     ✓ .bkit/templates/.husky/pre-push: the dev-push block names bkit branches push, not a raw git push 2108ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 2434ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 2447ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 2726ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 2140ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 2345ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 2111ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1815ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 2393ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 2119ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1930ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 1973ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 3875ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 3685ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 2242ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 8788ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 3671ms
     ✓ .husky/pre-push: a code file in the push → the full gate 3953ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 4533ms
     ✓ .husky/pre-push: the dev-push block names bkit branches push, not a raw git push 3838ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 3660ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 2613ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 3145ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 3659ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 4789ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 6811ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 5484ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 3088ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 2600ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 2257ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 2529ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 5041ms
     ✓ .husky/pre-push: a code push still runs them 3820ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 5646ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 5554ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 1745ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 1086ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 663ms
     ✓ untrusted .envrc still prints the direnv allow line 502ms
     ✓ no .envrc → no direnv call 975ms
     ✓ direnv not on PATH → gates run, no warning 2958ms
     ✓ CI set → no direnv call 1055ms
     ✓ delete-only push through direnv exec → exit 0, no gate 688ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 1183ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 1177ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 2277ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 3272ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 3035ms
     ✓ open PR that merges cleanly → gates run, no message 3813ms
     ✓ no open PR → no fetch, gates run 3268ms
     ✓ gh not on PATH → warns, gates run 2368ms
     ✓ gh not on PATH → warns, gates run for both hook copies 2338ms
     ✓ base fetch fails → warns, gates run 3343ms
     ✓ dev push → no PR lookup 2423ms
     ✓ min push of a conflicting PR → blocked 3245ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 3321ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 7757ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 4808ms
     ✓ fork PR with the same head branch name → ignored, gates run 3444ms
     ✓ shallow clone → no base fetch, warns, gates run 3447ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 3032ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 2972ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 3392ms
[machine-lock] passed TERM on to bkit tests run bkit:gate:changed 1290-guard-hooks-refused build-holistic-gate; waiting for it to finish before releasing its lock
 ELIFECYCLE  Command failed with exit code 143.
