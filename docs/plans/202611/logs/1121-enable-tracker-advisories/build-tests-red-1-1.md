Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/1121-enable-tracker-advisories-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/checks/after/github.test.ts` "buildTrackerSetupAdvisory fires for antigravity-only install" | red | failure: expected null not to be null |
| 1 | `.bkit/core/engine/checks/after/github.test.ts` "buildGithubProjectAdvisory fires for antigravity-only install" | red | failure: expected null not to be null |
| 2 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus summarizes antigravity google model pins" | red | failure: expected '[bkit] Host/provider status (read-onl…' to contain 'antigravity: INSTALLED (provider: go…' |
| 2 | `.bkit/core/engine/commands/install/doctor.test.ts` "runDoctor prints antigravity host diagnostics when antigravity is installed" | red | failure: expected '[bkit-doctor] Running advisory scan (…' to contain '--- antigravity host diagnostics ---' |
| 3 | `.bkit/core/engine/install/modules/antigravity.test.ts` "antigravity-setup advisory describes SessionStart and hybrid swarm delegation" | red | failure: expected 'Three things that differ from the oth…' to contain 'Model: "inherit"' |

## Gaps

None.

## Lint output — `.bkit/core/engine/checks/after/github.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/after/github.test.ts

Found 0 warnings and 0 errors.
Finished in 124ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/after/github.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/after/github.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories

 ❯ .bkit/core/engine/checks/after/github.test.ts (67 tests | 2 failed) 37ms
   ✓ Trivy required-check migration (6)
     ✓ detects the legacy classic requirement and preserves protection in its instructions 2ms
     ✓ detects a legacy context in an active ruleset 1ms
     ✓ stays quiet when every checked requirement already uses the branded name 0ms
     ✓ reports an unavailable protection read instead of treating it as clean 0ms
     ✓ reports partial reads when the protected-branch budget is exceeded 1ms
     ✓ does not query protection when the workflow is absent 1ms
   ✓ detectProjectsToolset (5)
     ✓ 'present' when X-MCP-Toolsets includes projects 0ms
     ✓ 'missing' when header present but omits projects (old-install drift) 0ms
     ✓ 'unknown' when .mcp.json absent 0ms
     ✓ 'unknown' when github server has no toolset header (can't judge) 0ms
     ✓ 'unknown' (does not throw) on malformed JSON 0ms
   ✓ detectActionsWritePermissions (4)
     ✓ 'present' when write perms AND PR approval allowed 0ms
     ✓ 'missing' when permissions are read-only 0ms
     ✓ 'missing' when PR creation/approval is disabled even if write 0ms
     ✓ 'unknown' when gh CLI throws (unavailable / unauthenticated) 0ms
   ✓ buildGithubProjectAdvisory (13)
     ✓ returns null when workflows are not installed 0ms
     ✓ returns null when tracker is linear 1ms
     ✓ returns null when tracker is jira 0ms
     ✓ flags both prerequisites when config absent and toolset missing 1ms
     ✓ flags only the toolset when config is present but projects toolset missing 1ms
     ✓ flags only the config when toolset present but bkit.tracker.github.project absent 1ms
     ✓ returns null when both prerequisites are satisfied 1ms
     ✓ accepts a personal board URL with a trailing view 1ms
     ✓ stays quiet on explicit opt-out (bkit.tracker.github.project: false), even with toolset missing 1ms
     ✓ flags a project that is not a board URL (https://github.com/acme/web) 1ms
     ✓ flags a project that is not a board URL (https://github.com/orgs/acme/projects/0) 1ms
     ✓ flags a project that is not a board URL (github.com/orgs/acme/projects/7) 1ms
     ✓ shows the URL form for both owner kinds and the token each reaches 1ms
   ✓ detectMainBranchProtection (3)
     ✓ returns 'present' when gh api returns 200 0ms
     ✓ returns 'missing' when gh api stderr contains 'Branch not protected' 0ms
     ✓ returns 'unknown' when gh is unauthenticated / not a git repo 0ms
   ✓ buildCloudSetupAdvisory (14)
     ✓ bkit-cloud.yml present → cloud-router (informational, active) 1ms
     ✓ nudges (cloud-router-none) when workflows exist but the router is absent 0ms
     ✓ returns null when no workflows dir exists (no CI to route on — no nudge) 0ms
     ✓ stays quiet when bkit.cloud.agent is explicitly 'none' (deliberate opt-out) 0ms
     ✓ still nudges when bkit.cloud.agent is absent (undecided, not opted out) 1ms
     ✓ still nudges when bkit.cloud.agent is the empty value install seeds 0ms
     ✓ router presence wins over a stale bkit.cloud.agent=none field 1ms
     ✓ adopted copy serving the GitHub tracker only under %s gives cloud-router-tracker-stale 1ms
     ✓ adopted copy without openai/codex-action under cloud.agent codex gives cloud-router-codex-missing 1ms
     ✓ missing id-token wins over tracker-stale and tracker-stale over codex-missing 1ms
     ✓ cloud-claude-missing-id-token action names the template re-copy, not --tracker=github 1ms
     ✓ jira tracker without a router gets the tracker-neutral cloud-router-none nudge 0ms
     ✓ cloud-router advisory names the Claude GitHub App only for cloud.agent claude 1ms
     ✓ adopted router with no bkit.cloud.agent gives cloud-router-agent-unset naming bkit install --auto= 1ms
   ✓ buildTrackerSetupAdvisory — explicit-none opt-out symmetry (12)
     ✓ nudges (tracker-setup-none) when bkit.tracker.default is absent (undecided) 0ms
     ✓ nudges when bkit.tracker.default is the empty value install seeds 0ms
     ✓ stays quiet when bkit.tracker.default is explicitly 'none' (deliberate opt-out) 0ms
     ✓ reports an unknown bkit.tracker.default GitHub as a blocker naming the value and the valid names 0ms
     ✓ reports an unknown bkit.tracker.default asana as a blocker naming the value and the valid names 0ms
     ✓ informational when tracker is github, naming BKIT_GH_TOKEN 0ms
     ✓ informational when tracker is linear, naming BKIT_LINEAR_API_KEY 0ms
     ✓ informational when tracker is jira, naming BKIT_JIRA_API_KEY 0ms
     ✓ github: fires with only .cursor/ installed, stays quiet with no host installed 1ms
     ✓ linear: fires with only .cursor/ installed, stays quiet with no host installed 1ms
     ✓ jira: fires with only .cursor/ installed, stays quiet with no host installed 1ms
     ✓ jira: names the admin switch, the token and the package.json keys 0ms
   ✓ buildGithubProjectTokenScopeAdvisory (8)
     ✓ classic token with the project scope: quiet 0ms
     ✓ classic token without the project scope: names the fix 0ms
     ✓ fine-grained token that can see the board: quiet 0ms
     ✓ fine-grained token whose board query returns null: names the fix 0ms
     ✓ fine-grained token whose board query is refused: names the fix 0ms
     ✓ gh unavailable or unauthenticated: quiet (cannot judge) 0ms
     ✓ no board configured, another tracker, or cloud: no gh call at all 0ms
     ✓ never prints the token 0ms
   ❯ installed-host gating for Antigravity, Codex, and OpenCode (2)
     × buildTrackerSetupAdvisory fires for antigravity-only install 3ms
     × buildGithubProjectAdvisory fires for antigravity-only install 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/after/github.test.ts > installed-host gating for Antigravity, Codex, and OpenCode > buildTrackerSetupAdvisory fires for antigravity-only install
AssertionError: expected null not to be null
 ❯ .bkit/core/engine/checks/after/github.test.ts:723:20
    721|     fs.mkdirSync(path.join(tmpDir, ".agents", "plugins", "bkit", "agen…
    722|     const gh = buildTrackerSetupAdvisory(tmpDir);
    723|     expect(gh).not.toBeNull();
       |                    ^
    724|     expect(gh!.id).toBe("tracker-setup-github");
    725|     expect(gh!.severity).toBe("advisory");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/checks/after/github.test.ts > installed-host gating for Antigravity, Codex, and OpenCode > buildGithubProjectAdvisory fires for antigravity-only install
AssertionError: expected null not to be null
 ❯ .bkit/core/engine/checks/after/github.test.ts:767:21
    765|     fs.mkdirSync(path.join(tmpDir, ".agents", "plugins", "bkit", "agen…
    766|     const res = buildGithubProjectAdvisory(tmpDir);
    767|     expect(res).not.toBeNull();
       |                     ^
    768|     expect(res!.id).toBe("github-project-board-sync-unconfigured");
    769|     expect(res!.severity).toBe("advisory");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 65 passed (67)
   Start at  00:49:40
   Duration  144ms (tests 44%, transform 19%, import 18%, setup 17%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Xp9bQo/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/install/doctor.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/install/doctor.test.ts

Found 0 warnings and 0 errors.
Finished in 74ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/install/doctor.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/install/doctor.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories

 ❯ .bkit/core/engine/commands/install/doctor.test.ts (11 tests | 2 failed) 30ms
   ❯ runStatus — read-only host/provider status (8)
     ✓ reports every host absent for an empty dir 2ms
     ✓ reports residual OpenCode runtime files as absent 1ms
     ✓ reports installed hosts, the claude model from settings, and a multi-provider opencode line 1ms
     ✓ surfaces a parse-error for a malformed opencode.json 1ms
     ✓ reports the per-agent model pins rendered into .opencode/agents/ 1ms
     ✓ names the single pin, and opencode.json's own default model when set 1ms
     ✓ says no pin is rendered when .opencode/agents/ carries none 1ms
     × runStatus summarizes antigravity google model pins 5ms
   ✓ readOpencodeModelPins / formatOpencodeModelPins (2)
     ✓ groups pins by model, most-used first, ties by id 6ms
     ✓ returns [] when .opencode/agents/ is absent 0ms
   ❯ runDoctor — antigravity host diagnostics (1)
     × runDoctor prints antigravity host diagnostics when antigravity is installed 11ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/install/doctor.test.ts > runStatus — read-only host/provider status > runStatus summarizes antigravity google model pins
AssertionError: expected '[bkit] Host/provider status (read-onl…' to contain 'antigravity: INSTALLED  (provider: go…'

- Expected
+ Received

- antigravity: INSTALLED  (provider: google / models: gemini-4-carbon (2 agents), gemini-4-neon (1 agent))
+ [bkit] Host/provider status (read-only — no writes)
+ [bkit] Working directory: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-status-Figh6s
+ [bkit] claude:  absent  (provider: anthropic / claude (default))
+ [bkit] cursor:  absent
+ [bkit] opencode: absent (run: bkit install --opencode=<provider>)
+ [bkit] codex:   absent (run: bkit install --codex)
+ [bkit] antigravity: INSTALLED  (provider: google)
+ [bkit] Installed hosts: antigravity

 ❯ .bkit/core/engine/commands/install/doctor.test.ts:154:19
    152|     writeAntigravityAgent("bkit-d.md", null);
    153|     runStatus(cwd, "[bkit]");
    154|     expect(out()).toContain(
       |                   ^
    155|       "antigravity: INSTALLED  (provider: google / models: gemini-4-ca…
    156|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/install/doctor.test.ts > runDoctor — antigravity host diagnostics > runDoctor prints antigravity host diagnostics when antigravity is installed
AssertionError: expected '[bkit-doctor] Running advisory scan (…' to contain '--- antigravity host diagnostics ---'

- Expected
+ Received

- --- antigravity host diagnostics ---
+ [bkit-doctor] Running advisory scan (no managed-file writes)
+ [bkit-doctor] Payload roots: core=/Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories/.bkit/core shared=/Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories/.bkit/shared templates=/Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories/.bkit/templates
+
+ ==========================================================
+ bkit advisories
+ ==========================================================
+
+ 3 finding(s) — 0 blocker, 3 advisory.
+
+ INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.
+
+ --- 1/3 [advisory] bkit-not-on-path ---
+ Detect: `bkit` is not on PATH — commands must be run as `pnpm bkit <verb>` or `pnpm exec bkit <verb>`.
+ Action: [bkit] Add a shell alias so you can type `bkit <verb>` directly. Add to ~/.zshrc (or ~/.bashrc), then reload:
+
+     alias bkit='pnpm bkit'
+     source ~/.zshrc
+
+ For `bkit cursor` / `bkit opencode` (GUI app launchers), run from the repo root in
+ an external terminal (Terminal.app / iTerm2) — not from inside the running app.
+
+ --- 2/3 [advisory] project-docs-index-missing ---
+ Detect: .agents/docs.md is absent, so agents have no list of the project's own documents to consult.
+ Action: Run `bkit install` to write .agents/docs.md, then add a row under `## Project Documents` for each project document you keep. Until then agents warn and fall back to repository evidence.
+
+ --- 3/3 [advisory] project-docs-missing ---
+ Detect: No project document covers: docs/components.md, docs/technology.md, docs/design.md, docs/architecture.md, docs/setup.md, docs/security.md, docs/testing.md, docs/observability.md, docs/data-schema.md, docs/deployments.md, docs/noise.md.
+ Action: Copy the starter for each topic you want from `.bkit/templates/docs/` into `docs/`, fill it in from the repository, and add its row to `## Project Documents` in .agents/docs.md. A document you already keep elsewhere counts: index it with `Equivalent to <recommended path>` in its Scope cell. Skip topics that do not apply. Fill the docs in the order of .bkit/templates.md § Project docs — adoption order.
+
+ --- Setup tips ---
+ Things not set up yet, most useful first. For the person: each tip says what goes wrong today and a sentence to ask your agent. For an AI agent: follow each tip's Agent steps unless the person declines it. Silence a tip by adding its id to `bkit.advisories.ignore` in package.json; `bkit-upgrade` cannot be silenced. Full template catalogue: .bkit/templates.md.
+
+ 1. Let agents look code up directly (serena)
+    Agents are finding code by searching for words, which is slower, costs more, and misses things. Set up Serena so they can look code up directly.
+    Why: Serena lets agents look up code the way your editor does ("where is this defined, and what uses it?") instead of guessing from text search and reading whole files. That means fewer accidental changes, fewer rounds of you correcting them, and lower running costs because they read less. It can only look things up, never change your files.
+    Ask your agent: "Run `brew install uv` and `uv tool install -p 3.13 serena-agent`, copy .bkit/templates/.serena/project.yml to .serena/project.yml and .bkit/templates/scripts/serena/ to scripts/serena/, then add the `serena` server from scripts/serena/bkit-serena.mcp.json to .mcp.json (details: .bkit/templates.md § Serena)."
+    Agent steps: `.bkit/templates.md` § Serena.
+
+ 2. Automatic checks on every change (ci-workflow)
+    Nothing checks your changes automatically before they're merged, so broken code can land unnoticed. Add bkit's check workflow.
+    Why: This runs your tests and checks on GitHub every time something changes, and bkit's ship step waits for it to pass before merging. Without it, "shipped" only means "merged", not "checked".
+    Ask your agent: "Copy .bkit/templates/.github/workflows/bkit-ci.yml to .github/workflows/<the file package.json `bkit.testing.ciWorkflow` names; default bkit-ci.yml>, replace `main` and `{{NODE_VERSION}}` in it with my default branch and Node major version, and add the `typecheck`, `lint`, `format:check`, `bkit:lint:prose`, `bkit:slop:delta` and `test` scripts to package.json as listed in .bkit/templates.md § Gate tool scripts."
+    Agent steps: `.bkit/templates.md` § CI workflow and § Gate tool scripts.
+
+ 3. Catch problems before they leave your machine (husky)
+    Mistakes are only caught after changes reach GitHub. Add the local checks so they're caught the moment a change is saved to git.
+    Why: These run the same checks on your own computer, in seconds, whenever a change is committed or pushed. Without them you find out minutes later from a failed build, after the agent has moved on and fixing it costs more.
+    Ask your agent: "Run `pnpm add -D husky`, add `"prepare": "husky"` to the package.json scripts, copy .bkit/templates/.husky/pre-commit and .bkit/templates/.husky/pre-push to .husky/, and run `chmod +x .husky/pre-commit .husky/pre-push`."
+    Agent steps: `.bkit/templates.md` § Git hooks.
+
+ 4. Consistent formatting (prettier)
+    There's no shared formatting setup, so reviews fill up with spacing changes that hide the real ones. Add Prettier with bkit's ignore file.
+    Why: Prettier (a code formatter) makes every file follow the same layout. bkit's ignore file stops it reformatting bkit's own files, which would otherwise show up as false changes every time bkit updates.
+    Ask your agent: "Copy .bkit/templates/prettierignore.example to .prettierignore first, then run `pnpm add -D prettier` and add `"format:check": "prettier --check ."` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § Prettier.
+
+ 5. Catch junk code (slop-scan)
+    Nothing catches the junk code AI tends to write. Add slop-scan so new junk gets flagged before it's merged.
+    Why: Filler and dead code look fine when you skim a change, so they pile up unnoticed until the codebase is hard to trust. slop-scan flags only new problems, so it won't bury you in old ones.
+    Ask your agent: "Run `pnpm add -D slop-scan`, copy .bkit/templates/slop-scan.config.json to slop-scan.config.json and .bkit/templates/scripts/slop/ to scripts/slop/, and add `"lint:slop": "slop-scan scan ."` and `"bkit:slop:delta": "bkit ci slop"` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § slop-scan.
+
+ 6. Keep written docs tight (vale)
+    Nothing checks the project's written docs, so they slowly fill with vague, padded wording that agents then have to read. Add Vale.
+    Why: Agents read your docs and instructions on every run. Padded writing costs time and money every time it's read, and vague rules get followed vaguely. Vale (a writing checker) flags it.
+    Ask your agent: "Run `brew install vale`, copy .bkit/templates/.vale.ini to .vale.ini and .bkit/templates/.vale/styles/Bkit/ to .vale/styles/Bkit/, then run `vale sync`."
+    Agent steps: `.bkit/templates.md` § Vale.
+
+ 7. Quick tidy-up on commit (lint-staged)
+    The commit check has nothing to run. Add lint-staged so it tidies just the files you're committing.
+    Why: It formats only the handful of files in each change, in about a second. Without it the commit check either does nothing or is slow enough that people start skipping it.
+    Ask your agent: "Run `pnpm add -D lint-staged prettier` and copy .bkit/templates/lintstagedrc.example.json to .lintstagedrc.json."
+    Agent steps: `.bkit/templates.md` § lint-staged.
+
+ 8. Keep passwords the same everywhere (secrets-sync)
+    Your deployment passwords are updated by hand in each service. Add bkit's sync tool so they're set in one place and copied everywhere.
+    Why: The same password usually lives in several places: your hosting, your database, GitHub. When one falls out of step you get "works for me, broken in production", the slowest kind of bug to find. This keeps them matching and proves it without showing any values.
+    Ask your agent: "Copy .bkit/templates/scripts/secrets/ to scripts/secrets/, fill in scripts/secrets/bkit-secrets.config.mjs for the services this project uses, then run `node scripts/secrets/bkit-secrets.mjs sync --dry-run`."
+    Agent steps: `.bkit/templates.md` § Secrets sync.
+
+ 9. A map of the code (graphify)
+    Optional: add graphify to keep an up-to-date map of how your code fits together.
+    Why: With a map, agents check what already exists before building it again. Without one, agents and reviews work out the structure from scratch each time. That's slower, and it's easy to miss how one change ripples into another part of the code.
+    Ask your agent: "Run `uv tool install "graphifyy[sql]"`, copy .bkit/templates/scripts/graphify/ to scripts/graphify/ and .bkit/templates/.graphifyignore to .graphifyignore, then add the graph scripts to package.json as listed in .bkit/templates.md § graphify."
+    Agent steps: `.bkit/templates.md` § graphify.
+
+ 10. Project docs (project-docs)
+    Fill the project docs in waves, because each doc reads facts the earlier ones record.
+    Why: Agents read your architecture, testing and security docs before they plan and build. A doc that is missing or still holds the starter text gives them nothing to go on, so they guess from the code each time.
+    Caution: Ignoring either the missing-doc advisory or the unfilled-doc advisory also silences this tip and the other advisory.
+    Ask your agent: "Fill in my project docs in the order of .bkit/templates.md § Project docs — adoption order: copy each missing starter from .bkit/templates/docs/ to docs/, fill it from the repository, and add its row to .agents/docs.md."
+    Agent steps: `.bkit/templates.md` § Project docs — adoption order.
+
+ 11. Readable table changes (prettier-tables)
+    Optional: if your docs have tables, add this so editing one cell doesn't show the whole table as changed.
+    Why: Changing one cell normally reformats the whole table, so a one-word edit looks like a page of changes and reviewers can't see what actually moved.
+    Ask your agent: "Copy .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs to scripts/prettier/ and run `node scripts/prettier/bkit-insert-ignore.mjs`."
+    Agent steps: `.bkit/templates.md` § Prettier tables.
+
+ 12. Tokens for apps opened from the Dock (launchd)
+    On a Mac, apps opened from the Dock don't see your sign-in tokens, so they start signed out even though the same thing works in the terminal. Add bkit's loader.
+    Why: The terminal loads your tokens, but apps started from the Dock or Finder skip that step. This one-time setup gives those apps the tokens too.
+    Ask your agent: "Copy .bkit/templates/scripts/launchd/bkit-launchd-env.sh to scripts/launchd/, .bkit/templates/scripts/launchd/bkit-launchd.env.example to ~/.config/bkit/launchd.env and .bkit/templates/scripts/launchd/bkit-launchd.plist to ~/Library/LaunchAgents/ai.bkit.launchd.plist (fill in its paths), then run `launchctl bootstrap gui/$UID ~/Library/LaunchAgents/ai.bkit.launchd.plist`."
+    Agent steps: `.bkit/templates.md` § Launchd GUI environment.
+
+ ==========================================================
+
+ [bkit-doctor] Wrote .bkit/advisories.md (3 items).

 ❯ .bkit/core/engine/commands/install/doctor.test.ts:263:22
    261|     await runDoctor(new Set(), null);
    262|     const foundOut = out();
    263|     expect(foundOut).toContain("--- antigravity host diagnostics ---");
       |                      ^
    264|     expect(foundOut).toContain("agy binary: FOUND (/usr/local/bin/agy)…
    265|     expect(foundOut).toMatch(/\.agents\/plugins\/bkit\/hooks\.json[^\n…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 9 passed (11)
   Start at  00:49:40
   Duration  193ms (import 35%, transform 32%, tests 22%, setup 10%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-t85eqO/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/install/modules/antigravity.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/modules/antigravity.test.ts

Found 0 warnings and 0 errors.
Finished in 73ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/install/modules/antigravity.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/modules/antigravity.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > writes plugin prompts + workflow skills, and stamps the managed version
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > never writes Codex's `.agents/skills/`
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > is idempotent — a second render writes nothing
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > writes plugin.json, hooks.json, both hook scripts, and emits the setup advisory
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > warns when Codex is also installed (skill-overlap advisory)
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > stays silent about the overlap when Codex is absent
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > antigravity-setup advisory describes SessionStart and hybrid swarm delegation
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

 ❯ .bkit/core/engine/install/modules/antigravity.test.ts (10 tests | 1 failed) 145ms
   ✓ applyAntigravityWorkflowSkill (3)
     ✓ resolves tracker blocks then emits name + description frontmatter 2ms
     ✓ tags Antigravity and Codex workflow skills distinctly and redirects Antigravity from Codex skills 1ms
     ✓ deduplicates the Antigravity redirect and strips repeated CRLF blank lines in applyCodexSkill 0ms
   ✓ renderAntigravityAgentsSkills (3)
     ✓ writes plugin prompts + workflow skills, and stamps the managed version 27ms
     ✓ never writes Codex's `.agents/skills/` 15ms
     ✓ is idempotent — a second render writes nothing 25ms
   ❯ runAntigravityModule (4)
     ✓ writes plugin.json, hooks.json, both hook scripts, and emits the setup advisory 19ms
     ✓ warns when Codex is also installed (skill-overlap advisory) 17ms
     ✓ stays silent about the overlap when Codex is absent 17ms
     × antigravity-setup advisory describes SessionStart and hybrid swarm delegation 20ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > antigravity-setup advisory describes SessionStart and hybrid swarm delegation
AssertionError: expected 'Three things that differ from the oth…' to contain 'Model: "inherit"'

- Expected
+ Received

- Model: "inherit"
+ Three things that differ from the other hosts:
+ 1. Workflows are SKILLS here, not slash commands: Antigravity discovers them under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` (the plugin activates per project — no toggle).
+ 2. Workflow skills spawn subagents natively with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`) in a fresh conversation, instructing each subagent to read and follow its `.agents/plugins/bkit/agents/<name>.md` prompt file.
+ 3. Rules (`SessionStart`), GateGuard, ReadGuard and guardrails (`PreToolUse` on IDE + App 2.0 tool names: `write_to_file` / `replace_file_content` / `multi_replace_file_content` / `write_file` / `edit_file` / `view_file` / `read_file` / `run_command`) are wired from `.agents/plugins/bkit/hooks.json`. See .bkit/providers.md.

 ❯ .bkit/core/engine/install/modules/antigravity.test.ts:272:20
    270|     expect(action).toContain('TypeName: "self"');
    271|     expect(action).toContain('Workspace: "inherit"');
    272|     expect(action).toContain('Model: "inherit"');
       |                    ^
    273|     expect(action).toContain("swarm");
    274|     expect(action).toContain('action: "add"');

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
   Start at  00:49:41
   Duration  258ms (tests 71%, import 11%, transform 10%, setup 7%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-I16cYm/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
