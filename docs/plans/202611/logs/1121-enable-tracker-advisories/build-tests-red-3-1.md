Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202611/1121-enable-tracker-advisories-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus summarizes claude agent model pins" | red | failure: expected '[bkit] Host/provider status (read-onl…' to contain 'claude: INSTALLED (provider: anthro…' |
| 6 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus summarizes cursor agent model pins" | red | failure: expected '[bkit] Host/provider status (read-onl…' to contain 'cursor: INSTALLED (provider: cursor…' |
| 6 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus summarizes codex agent model pins from toml" | red | failure: expected '[bkit] Host/provider status (read-onl…' to contain 'codex: INSTALLED (provider: openai…' |
| 7 | `.bkit/core/engine/commands/install/doctor.test.ts` "runDoctor prints claude host diagnostics when claude is installed" | red | failure: expected '[bkit-doctor] Running advisory scan (…' to contain '--- claude host diagnostics ---' |
| 7 | `.bkit/core/engine/commands/install/doctor.test.ts` "runDoctor prints codex host diagnostics when codex is installed" | red | failure: expected '[bkit-doctor] Running advisory scan (…' to contain '--- codex host diagnostics ---' |
| 7 | `.bkit/core/engine/commands/install/doctor.test.ts` "runDoctor prints cursor host diagnostics when cursor is installed" | red | failure: expected '[bkit-doctor] Running advisory scan (…' to contain '--- cursor host diagnostics ---' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/install/doctor.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/install/doctor.test.ts

```

## Runner output — `.bkit/core/engine/commands/install/doctor.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/install/doctor.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories

 ❯ .bkit/core/engine/commands/install/doctor.test.ts (18 tests | 6 failed) 86ms
   ❯ runStatus — read-only host/provider status (12)
     ✓ reports every host absent for an empty dir 2ms
     ✓ reports residual OpenCode runtime files as absent 1ms
     ✓ reports installed hosts, the claude model from settings, and a multi-provider opencode line 1ms
     ✓ surfaces a parse-error for a malformed opencode.json 1ms
     ✓ reports the per-agent model pins rendered into .opencode/agents/ 1ms
     ✓ names the single pin, and opencode.json's own default model when set 1ms
     ✓ says no pin is rendered when .opencode/agents/ carries none 1ms
     ✓ runStatus summarizes antigravity google model pins 2ms
     ✓ runStatus skips non-file md entries and non-directory agents path without crashing 6ms
     × runStatus summarizes claude agent model pins 5ms
     × runStatus summarizes cursor agent model pins 3ms
     × runStatus summarizes codex agent model pins from toml 2ms
   ✓ readOpencodeModelPins / formatOpencodeModelPins (2)
     ✓ groups pins by model, most-used first, ties by id 1ms
     ✓ returns [] when .opencode/agents/ is absent 0ms
   ❯ runDoctor — antigravity host diagnostics (4)
     ✓ runDoctor prints antigravity host diagnostics when antigravity is installed 26ms
     × runDoctor prints claude host diagnostics when claude is installed 12ms
     × runDoctor prints codex host diagnostics when codex is installed 9ms
     × runDoctor prints cursor host diagnostics when cursor is installed 11ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/install/doctor.test.ts > runStatus — read-only host/provider status > runStatus summarizes claude agent model pins
AssertionError: expected '[bkit] Host/provider status (read-onl…' to contain 'claude:  INSTALLED  (provider: anthro…'

- Expected
+ Received

- claude:  INSTALLED  (provider: anthropic / claude-opus-4-8; models: claude-opus-5-5 (2 agents), claude-sonnet-5 (1 agent))
+ [bkit] Host/provider status (read-only — no writes)
+ [bkit] Working directory: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-status-qv4DPQ
+ [bkit] claude:  INSTALLED  (provider: anthropic / claude-opus-4-8)
+ [bkit] cursor:  absent
+ [bkit] opencode: absent (run: bkit install --opencode=<provider>)
+ [bkit] codex:   absent (run: bkit install --codex)
+ [bkit] antigravity: absent (run: bkit install --antigravity)
+ [bkit] Installed hosts: claude

 ❯ .bkit/core/engine/commands/install/doctor.test.ts:236:19
    234|     writeMdAgent(".claude/agents", "bkit-d.md", null);
    235|     runStatus(cwd, "[bkit]");
    236|     expect(out()).toContain(
       |                   ^
    237|       "claude:  INSTALLED  (provider: anthropic / claude-opus-4-8; mod…
    238|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/commands/install/doctor.test.ts > runStatus — read-only host/provider status > runStatus summarizes cursor agent model pins
AssertionError: expected '[bkit] Host/provider status (read-onl…' to contain 'cursor:  INSTALLED  (provider: cursor…'

- Expected
+ Received

- cursor:  INSTALLED  (provider: cursor / models: cursor-grok-4.5-high (2 agents), cursor-composer-2 (1 agent))
+ [bkit] Host/provider status (read-only — no writes)
+ [bkit] Working directory: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-status-sjqFCv
+ [bkit] claude:  absent  (provider: anthropic / claude (default))
+ [bkit] cursor:  INSTALLED
+ [bkit] opencode: absent (run: bkit install --opencode=<provider>)
+ [bkit] codex:   absent (run: bkit install --codex)
+ [bkit] antigravity: absent (run: bkit install --antigravity)
+ [bkit] Installed hosts: cursor

 ❯ .bkit/core/engine/commands/install/doctor.test.ts:254:19
    252|     writeMdAgent(".cursor/agents", "bkit-d.md", null);
    253|     runStatus(cwd, "[bkit]");
    254|     expect(out()).toContain(
       |                   ^
    255|       "cursor:  INSTALLED  (provider: cursor / models: cursor-grok-4.5…
    256|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/commands/install/doctor.test.ts > runStatus — read-only host/provider status > runStatus summarizes codex agent model pins from toml
AssertionError: expected '[bkit] Host/provider status (read-onl…' to contain 'codex:   INSTALLED  (provider: openai…'

- Expected
+ Received

- codex:   INSTALLED  (provider: openai / models: gpt-6.1-sol (2 agents), gpt-6.1-mini (1 agent))
+ [bkit] Host/provider status (read-only — no writes)
+ [bkit] Working directory: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-status-vKjebk
+ [bkit] claude:  absent  (provider: anthropic / claude (default))
+ [bkit] cursor:  absent
+ [bkit] opencode: absent (run: bkit install --opencode=<provider>)
+ [bkit] codex:   INSTALLED  (provider: openai)
+ [bkit] antigravity: absent (run: bkit install --antigravity)
+ [bkit] Installed hosts: codex

 ❯ .bkit/core/engine/commands/install/doctor.test.ts:287:15
    285|     runStatus(cwd, "[bkit]");
    286|     const o = out();
    287|     expect(o).toContain(
       |               ^
    288|       "codex:   INSTALLED  (provider: openai / models: gpt-6.1-sol (2 …
    289|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/commands/install/doctor.test.ts > runDoctor — antigravity host diagnostics > runDoctor prints claude host diagnostics when claude is installed
AssertionError: expected '[bkit-doctor] Running advisory scan (…' to contain '--- claude host diagnostics ---'

- Expected
+ Received

- --- claude host diagnostics ---
+ [bkit-doctor] Running advisory scan (no managed-file writes)
+ [bkit-doctor] Payload roots: core=/Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories/.bkit/core shared=/Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories/.bkit/shared templates=/Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories/.bkit/templates
+
+ ==========================================================
+ bkit advisories
+ ==========================================================
+
+ 6 finding(s) — 0 blocker, 6 advisory.
+
+ INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.
+
+ --- 1/6 [advisory] tier2-json-drift ---
+ Detect: .claude/settings.json is missing bkit-owned content: missing: $schema; missing: env; missing: permissions; missing: hooks.
+ Action: Run `pnpm bkit install` to restore the bkit-owned scope. Consumer-only keys outside the template tree will be preserved.
+
+ --- 2/6 [advisory] bkit-not-on-path ---
+ Detect: `bkit` is not on PATH — commands must be run as `pnpm bkit <verb>` or `pnpm exec bkit <verb>`.
+ Action: [bkit] Add a shell alias so you can type `bkit <verb>` directly. Add to ~/.zshrc (or ~/.bashrc), then reload:
+
+     alias bkit='pnpm bkit'
+     source ~/.zshrc
+
+ For `bkit cursor` / `bkit opencode` (GUI app launchers), run from the repo root in
+ an external terminal (Terminal.app / iTerm2) — not from inside the running app.
+
+ --- 3/6 [advisory] tracker-setup-none ---
+ Detect: bkit tracker is not configured (`bkit.tracker.default` absent). Workflows run but every tracker call is a no-op.
+ Action: Optional post-install decision. Run `bkit install --tracker=github` (recommended), `--tracker=linear` or `--tracker=jira` to enable tracker integration. GitHub tracker requires `BKIT_GH_TOKEN` in `.bkit/.env` (fine-grained PAT for one owner, classic PAT across owners). Linear tracker requires `BKIT_LINEAR_API_KEY` in `.bkit/.env`. Jira tracker requires `BKIT_JIRA_API_KEY` in `.bkit/.env` and `bkit.tracker.jira` in package.json. To opt out and silence this advisory, set `bkit.tracker.default` to `"none"` in package.json.
+
+ --- 4/6 [advisory] cloud-secrets-three-locations ---
+ Detect: The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.
+ Action: Set each secret in the required locations:
+
+ 1. **Claude Code (web)**: open `https://claude.ai/code` → environment selector → your environment → **Environment variables**. Paste the block from `.claude/bkit-cloud.md` (gitignored), which also carries the setup script and network list. Claude reads both from the dashboard, NOT from the repo, so changes here do not require a commit.
+
+ **Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.
+
+ Same VALUE in all places.
+
+ --- 5/6 [advisory] project-docs-index-missing ---
+ Detect: .agents/docs.md is absent, so agents have no list of the project's own documents to consult.
+ Action: Run `bkit install` to write .agents/docs.md, then add a row under `## Project Documents` for each project document you keep. Until then agents warn and fall back to repository evidence.
+
+ --- 6/6 [advisory] project-docs-missing ---
+ Detect: No project document covers: docs/areas.md, docs/technology.md, docs/design.md, docs/architecture.md, docs/setup.md, docs/security.md, docs/testing.md, docs/observability.md, docs/data-schema.md, docs/deployments.md, docs/noise.md.
+ Action: Copy the starter for each topic you want from `.bkit/templates/docs/` into `docs/`, fill it in from the repository, and add its row to `## Project Documents` in .agents/docs.md. A document you already keep elsewhere counts: index it with `Equivalent to <recommended path>` in its Scope cell. Skip topics that do not apply. Fill the docs in the order of .bkit/templates.md § Project docs — adoption order.
+
+ --- Setup tips ---
+ Things not set up yet, most useful first. For the person: each tip says what goes wrong today and a sentence to ask your agent. For an AI agent: follow each tip's Agent steps unless the person declines it. Silence a tip by adding its id to `bkit.advisories.ignore` in package.json; `bkit-upgrade` cannot be silenced. Full template catalogue: .bkit/templates.md.
+
+ 1. Connect an issue tracker (tracker)
+    bkit isn't connected to an issue tracker, so it can't read the task it's working on or record what it did. Connect GitHub, Linear or Jira, or switch this tip off if you don't want one.
+    Why: Every workflow starts by reading the issue it's working on and reports progress back to it as it goes. Without a tracker, you have to paste in what the agent should look at each time, and nothing records what changed or why.
+    Ask your agent: "Connect bkit to GitHub Issues: re-run `bkit install` with the tool flags I use plus `--tracker=github` (it records `bkit.tracker.default` in package.json and adds the tracker server to .mcp.json). If I don't want a tracker, set `"issueTracker": "none"` under `bkit` in package.json instead."
+    Agent steps: `.bkit/install.md` § Optional post-install decisions. Opt out: `"bkit": { "tracker": { "default": "none" } }` in `package.json`.
+
+ 2. Let agents look code up directly (serena)
+    Agents are finding code by searching for words, which is slower, costs more, and misses things. Set up Serena so they can look code up directly.
+    Why: Serena lets agents look up code the way your editor does ("where is this defined, and what uses it?") instead of guessing from text search and reading whole files. That means fewer accidental changes, fewer rounds of you correcting them, and lower running costs because they read less. It can only look things up, never change your files.
+    Ask your agent: "Run `brew install uv` and `uv tool install -p 3.13 serena-agent`, copy .bkit/templates/.serena/project.yml to .serena/project.yml and .bkit/templates/scripts/serena/ to scripts/serena/, then add the `serena` server from scripts/serena/bkit-serena.mcp.json to .mcp.json (details: .bkit/templates.md § Serena)."
+    Agent steps: `.bkit/templates.md` § Serena.
+
+ 3. Automatic checks on every change (ci-workflow)
+    Nothing checks your changes automatically before they're merged, so broken code can land unnoticed. Add bkit's check workflow.
+    Why: This runs your tests and checks on GitHub every time something changes, and bkit's ship step waits for it to pass before merging. Without it, "shipped" only means "merged", not "checked".
+    Ask your agent: "Copy .bkit/templates/.github/workflows/bkit-ci.yml to .github/workflows/<the file package.json `bkit.testing.ciWorkflow` names; default bkit-ci.yml>, replace `main` and `{{NODE_VERSION}}` in it with my default branch and Node major version, and add the `typecheck`, `lint`, `format:check`, `bkit:lint:prose`, `bkit:slop:delta` and `test` scripts to package.json as listed in .bkit/templates.md § Gate tool scripts."
+    Agent steps: `.bkit/templates.md` § CI workflow and § Gate tool scripts.
+
+ 4. Catch problems before they leave your machine (husky)
+    Mistakes are only caught after changes reach GitHub. Add the local checks so they're caught the moment a change is saved to git.
+    Why: These run the same checks on your own computer, in seconds, whenever a change is committed or pushed. Without them you find out minutes later from a failed build, after the agent has moved on and fixing it costs more.
+    Ask your agent: "Run `pnpm add -D husky`, add `"prepare": "husky"` to the package.json scripts, copy .bkit/templates/.husky/pre-commit and .bkit/templates/.husky/pre-push to .husky/, and run `chmod +x .husky/pre-commit .husky/pre-push`."
+    Agent steps: `.bkit/templates.md` § Git hooks.
+
+ 5. Consistent formatting (prettier)
+    There's no shared formatting setup, so reviews fill up with spacing changes that hide the real ones. Add Prettier with bkit's ignore file.
+    Why: Prettier (a code formatter) makes every file follow the same layout. bkit's ignore file stops it reformatting bkit's own files, which would otherwise show up as false changes every time bkit updates.
+    Ask your agent: "Copy .bkit/templates/prettierignore.example to .prettierignore first, then run `pnpm add -D prettier` and add `"format:check": "prettier --check ."` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § Prettier.
+
+ 6. Catch junk code (slop-scan)
+    Nothing catches the junk code AI tends to write. Add slop-scan so new junk gets flagged before it's merged.
+    Why: Filler and dead code look fine when you skim a change, so they pile up unnoticed until the codebase is hard to trust. slop-scan flags only new problems, so it won't bury you in old ones.
+    Ask your agent: "Run `pnpm add -D slop-scan`, copy .bkit/templates/slop-scan.config.json to slop-scan.config.json and .bkit/templates/scripts/slop/ to scripts/slop/, and add `"lint:slop": "slop-scan scan ."` and `"bkit:slop:delta": "bkit ci slop"` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § slop-scan.
+
+ 7. Keep written docs tight (vale)
+    Nothing checks the project's written docs, so they slowly fill with vague, padded wording that agents then have to read. Add Vale.
+    Why: Agents read your docs and instructions on every run. Padded writing costs time and money every time it's read, and vague rules get followed vaguely. Vale (a writing checker) flags it.
+    Ask your agent: "Run `brew install vale`, copy .bkit/templates/.vale.ini to .vale.ini and .bkit/templates/.vale/styles/Bkit/ to .vale/styles/Bkit/, then run `vale sync`."
+    Agent steps: `.bkit/templates.md` § Vale.
+
+ 8. Quick tidy-up on commit (lint-staged)
+    The commit check has nothing to run. Add lint-staged so it tidies just the files you're committing.
+    Why: It formats only the handful of files in each change, in about a second. Without it the commit check either does nothing or is slow enough that people start skipping it.
+    Ask your agent: "Run `pnpm add -D lint-staged prettier` and copy .bkit/templates/lintstagedrc.example.json to .lintstagedrc.json."
+    Agent steps: `.bkit/templates.md` § lint-staged.
+
+ 9. Keep passwords the same everywhere (secrets-sync)
+    Your deployment passwords are updated by hand in each service. Add bkit's sync tool so they're set in one place and copied everywhere.
+    Why: The same password usually lives in several places: your hosting, your database, GitHub. When one falls out of step you get "works for me, broken in production", the slowest kind of bug to find. This keeps them matching and proves it without showing any values.
+    Ask your agent: "Copy .bkit/templates/scripts/secrets/ to scripts/secrets/, fill in scripts/secrets/bkit-secrets.config.mjs for the services this project uses, then run `node scripts/secrets/bkit-secrets.mjs sync --dry-run`."
+    Agent steps: `.bkit/templates.md` § Secrets sync.
+
+ 10. Summarise long sessions earlier (compaction-window)
+    Long sessions only summarise themselves when they're nearly full, so every step re-reads a huge history, and that re-reading is most of what a run costs. Set an earlier summarise point.
+    Why: Each request re-reads the whole session so far. Left at the default, a session grows close to the model's full size before it summarises, and most subagents never summarise at all. An earlier summarise point keeps every request smaller.
+    Caution: Summaries lose some detail. A summarise point set too low can stop agents mid-run. 300,000 tokens is a starting value, not yet checked on a real build.
+    Ask your agent: "Add `"autoCompactWindow": 300000` to .claude/settings.json."
+    Agent steps: `.bkit/providers.md` § Context compaction. Claude Code: `"autoCompactWindow": 300000` in `.claude/settings.json`.
+
+ 11. Stop loading claude.ai connectors in this project (claude-connectors)
+    Claude Code loads every connector on your claude.ai account in this project (for example email, calendar or file storage) and sends their names with every request, even when unused. If agents here don't use them, switch them off for this project.
+    Why: Every connector's tool names are re-sent on every request, which is the largest part of the starting load you can remove. The connectors keep working in ordinary Claude chats (web and desktop app) and in cloud routines; only Claude Code in this project stops loading them.
+    Ask your agent: "Check whether agents in this project use any claude.ai connectors. If none, add `"disableClaudeAiConnectors": true` to .claude/settings.json."
+    Agent steps: `.bkit/providers.md` § claude.ai connectors. Move anything agents use through a connector onto the project's MCP file first, then set `"disableClaudeAiConnectors": true` in `.claude/settings.json`.
+
+ 12. A map of the code (graphify)
+    Optional: add graphify to keep an up-to-date map of how your code fits together.
+    Why: With a map, agents check what already exists before building it again. Without one, agents and reviews work out the structure from scratch each time. That's slower, and it's easy to miss how one change ripples into another part of the code.
+    Ask your agent: "Run `uv tool install "graphifyy[sql]"`, copy .bkit/templates/scripts/graphify/ to scripts/graphify/ and .bkit/templates/.graphifyignore to .graphifyignore, then add the graph scripts to package.json as listed in .bkit/templates.md § graphify."
+    Agent steps: `.bkit/templates.md` § graphify.
+
+ 13. Project docs (project-docs)
+    Fill the project docs in waves, because each doc reads facts the earlier ones record.
+    Why: Agents read your architecture, testing and security docs before they plan and build. A doc that is missing or still holds the starter text gives them nothing to go on, so they guess from the code each time.
+    Caution: Ignoring either the missing-doc advisory or the unfilled-doc advisory also silences this tip and the other advisory.
+    Ask your agent: "Fill in my project docs in the order of .bkit/templates.md § Project docs — adoption order: copy each missing starter from .bkit/templates/docs/ to docs/, fill it from the repository, and add its row to .agents/docs.md."
+    Agent steps: `.bkit/templates.md` § Project docs — adoption order.
+
+ 14. Readable table changes (prettier-tables)
+    Optional: if your docs have tables, add this so editing one cell doesn't show the whole table as changed.
+    Why: Changing one cell normally reformats the whole table, so a one-word edit looks like a page of changes and reviewers can't see what actually moved.
+    Ask your agent: "Copy .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs to scripts/prettier/ and run `node scripts/prettier/bkit-insert-ignore.mjs`."
+    Agent steps: `.bkit/templates.md` § Prettier tables.
+
+ 15. Tokens for apps opened from the Dock (launchd)
+    On a Mac, apps opened from the Dock don't see your sign-in tokens, so they start signed out even though the same thing works in the terminal. Add bkit's loader.
+    Why: The terminal loads your tokens, but apps started from the Dock or Finder skip that step. This one-time setup gives those apps the tokens too.
+    Ask your agent: "Copy .bkit/templates/scripts/launchd/bkit-launchd-env.sh to scripts/launchd/, .bkit/templates/scripts/launchd/bkit-launchd.env.example to ~/.config/bkit/launchd.env and .bkit/templates/scripts/launchd/bkit-launchd.plist to ~/Library/LaunchAgents/ai.bkit.launchd.plist (fill in its paths), then run `launchctl bootstrap gui/$UID ~/Library/LaunchAgents/ai.bkit.launchd.plist`."
+    Agent steps: `.bkit/templates.md` § Launchd GUI environment.
+
+ ==========================================================
+
+ [bkit-doctor] Wrote .bkit/advisories.md (6 items).

 ❯ .bkit/core/engine/commands/install/doctor.test.ts:429:22
    427|     await runDoctor(new Set(), null);
    428|     const foundOut = out();
    429|     expect(foundOut).toContain("--- claude host diagnostics ---");
       |                      ^
    430|     expect(foundOut).toContain("claude binary: FOUND (/usr/local/bin/c…
    431|     expect(foundOut).toContain(".claude/settings.json: PRESENT");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/commands/install/doctor.test.ts > runDoctor — antigravity host diagnostics > runDoctor prints codex host diagnostics when codex is installed
AssertionError: expected '[bkit-doctor] Running advisory scan (…' to contain '--- codex host diagnostics ---'

- Expected
+ Received

- --- codex host diagnostics ---
+ [bkit-doctor] Running advisory scan (no managed-file writes)
+ [bkit-doctor] Payload roots: core=/Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories/.bkit/core shared=/Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories/.bkit/shared templates=/Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories/.bkit/templates
+
+ ==========================================================
+ bkit advisories
+ ==========================================================
+
+ 5 finding(s) — 0 blocker, 5 advisory.
+
+ INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.
+
+ --- 1/5 [advisory] bkit-not-on-path ---
+ Detect: `bkit` is not on PATH — commands must be run as `pnpm bkit <verb>` or `pnpm exec bkit <verb>`.
+ Action: [bkit] Add a shell alias so you can type `bkit <verb>` directly. Add to ~/.zshrc (or ~/.bashrc), then reload:
+
+     alias bkit='pnpm bkit'
+     source ~/.zshrc
+
+ For `bkit cursor` / `bkit opencode` (GUI app launchers), run from the repo root in
+ an external terminal (Terminal.app / iTerm2) — not from inside the running app.
+
+ --- 2/5 [advisory] tracker-setup-none ---
+ Detect: bkit tracker is not configured (`bkit.tracker.default` absent). Workflows run but every tracker call is a no-op.
+ Action: Optional post-install decision. Run `bkit install --tracker=github` (recommended), `--tracker=linear` or `--tracker=jira` to enable tracker integration. GitHub tracker requires `BKIT_GH_TOKEN` in `.bkit/.env` (fine-grained PAT for one owner, classic PAT across owners). Linear tracker requires `BKIT_LINEAR_API_KEY` in `.bkit/.env`. Jira tracker requires `BKIT_JIRA_API_KEY` in `.bkit/.env` and `bkit.tracker.jira` in package.json. To opt out and silence this advisory, set `bkit.tracker.default` to `"none"` in package.json.
+
+ --- 3/5 [advisory] cloud-secrets-three-locations ---
+ Detect: The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.
+ Action: Set each secret in the required locations:
+
+ 1. **Codex Cloud**: open ChatGPT → **Settings > Codex Cloud > Environments** → your environment → **Environment variables**. Paste the block from `.codex/bkit-cloud.md` (gitignored), which also carries the install script and allowed domains.
+
+ **Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.
+
+ Same VALUE in all places.
+
+ --- 4/5 [advisory] project-docs-index-missing ---
+ Detect: .agents/docs.md is absent, so agents have no list of the project's own documents to consult.
+ Action: Run `bkit install` to write .agents/docs.md, then add a row under `## Project Documents` for each project document you keep. Until then agents warn and fall back to repository evidence.
+
+ --- 5/5 [advisory] project-docs-missing ---
+ Detect: No project document covers: docs/areas.md, docs/technology.md, docs/design.md, docs/architecture.md, docs/setup.md, docs/security.md, docs/testing.md, docs/observability.md, docs/data-schema.md, docs/deployments.md, docs/noise.md.
+ Action: Copy the starter for each topic you want from `.bkit/templates/docs/` into `docs/`, fill it in from the repository, and add its row to `## Project Documents` in .agents/docs.md. A document you already keep elsewhere counts: index it with `Equivalent to <recommended path>` in its Scope cell. Skip topics that do not apply. Fill the docs in the order of .bkit/templates.md § Project docs — adoption order.
+
+ --- Setup tips ---
+ Things not set up yet, most useful first. For the person: each tip says what goes wrong today and a sentence to ask your agent. For an AI agent: follow each tip's Agent steps unless the person declines it. Silence a tip by adding its id to `bkit.advisories.ignore` in package.json; `bkit-upgrade` cannot be silenced. Full template catalogue: .bkit/templates.md.
+
+ 1. Connect an issue tracker (tracker)
+    bkit isn't connected to an issue tracker, so it can't read the task it's working on or record what it did. Connect GitHub, Linear or Jira, or switch this tip off if you don't want one.
+    Why: Every workflow starts by reading the issue it's working on and reports progress back to it as it goes. Without a tracker, you have to paste in what the agent should look at each time, and nothing records what changed or why.
+    Ask your agent: "Connect bkit to GitHub Issues: re-run `bkit install` with the tool flags I use plus `--tracker=github` (it records `bkit.tracker.default` in package.json and adds the tracker server to .mcp.json). If I don't want a tracker, set `"issueTracker": "none"` under `bkit` in package.json instead."
+    Agent steps: `.bkit/install.md` § Optional post-install decisions. Opt out: `"bkit": { "tracker": { "default": "none" } }` in `package.json`.
+
+ 2. Let agents look code up directly (serena)
+    Agents are finding code by searching for words, which is slower, costs more, and misses things. Set up Serena so they can look code up directly.
+    Why: Serena lets agents look up code the way your editor does ("where is this defined, and what uses it?") instead of guessing from text search and reading whole files. That means fewer accidental changes, fewer rounds of you correcting them, and lower running costs because they read less. It can only look things up, never change your files.
+    Ask your agent: "Run `brew install uv` and `uv tool install -p 3.13 serena-agent`, copy .bkit/templates/.serena/project.yml to .serena/project.yml and .bkit/templates/scripts/serena/ to scripts/serena/, then merge `[mcp_servers.serena]` from scripts/serena/bkit-serena.codex.toml into .codex/config.toml (details: .bkit/templates.md § Serena)."
+    Agent steps: `.bkit/templates.md` § Serena.
+
+ 3. Automatic checks on every change (ci-workflow)
+    Nothing checks your changes automatically before they're merged, so broken code can land unnoticed. Add bkit's check workflow.
+    Why: This runs your tests and checks on GitHub every time something changes, and bkit's ship step waits for it to pass before merging. Without it, "shipped" only means "merged", not "checked".
+    Ask your agent: "Copy .bkit/templates/.github/workflows/bkit-ci.yml to .github/workflows/<the file package.json `bkit.testing.ciWorkflow` names; default bkit-ci.yml>, replace `main` and `{{NODE_VERSION}}` in it with my default branch and Node major version, and add the `typecheck`, `lint`, `format:check`, `bkit:lint:prose`, `bkit:slop:delta` and `test` scripts to package.json as listed in .bkit/templates.md § Gate tool scripts."
+    Agent steps: `.bkit/templates.md` § CI workflow and § Gate tool scripts.
+
+ 4. Catch problems before they leave your machine (husky)
+    Mistakes are only caught after changes reach GitHub. Add the local checks so they're caught the moment a change is saved to git.
+    Why: These run the same checks on your own computer, in seconds, whenever a change is committed or pushed. Without them you find out minutes later from a failed build, after the agent has moved on and fixing it costs more.
+    Ask your agent: "Run `pnpm add -D husky`, add `"prepare": "husky"` to the package.json scripts, copy .bkit/templates/.husky/pre-commit and .bkit/templates/.husky/pre-push to .husky/, and run `chmod +x .husky/pre-commit .husky/pre-push`."
+    Agent steps: `.bkit/templates.md` § Git hooks.
+
+ 5. Consistent formatting (prettier)
+    There's no shared formatting setup, so reviews fill up with spacing changes that hide the real ones. Add Prettier with bkit's ignore file.
+    Why: Prettier (a code formatter) makes every file follow the same layout. bkit's ignore file stops it reformatting bkit's own files, which would otherwise show up as false changes every time bkit updates.
+    Ask your agent: "Copy .bkit/templates/prettierignore.example to .prettierignore first, then run `pnpm add -D prettier` and add `"format:check": "prettier --check ."` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § Prettier.
+
+ 6. Catch junk code (slop-scan)
+    Nothing catches the junk code AI tends to write. Add slop-scan so new junk gets flagged before it's merged.
+    Why: Filler and dead code look fine when you skim a change, so they pile up unnoticed until the codebase is hard to trust. slop-scan flags only new problems, so it won't bury you in old ones.
+    Ask your agent: "Run `pnpm add -D slop-scan`, copy .bkit/templates/slop-scan.config.json to slop-scan.config.json and .bkit/templates/scripts/slop/ to scripts/slop/, and add `"lint:slop": "slop-scan scan ."` and `"bkit:slop:delta": "bkit ci slop"` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § slop-scan.
+
+ 7. Keep written docs tight (vale)
+    Nothing checks the project's written docs, so they slowly fill with vague, padded wording that agents then have to read. Add Vale.
+    Why: Agents read your docs and instructions on every run. Padded writing costs time and money every time it's read, and vague rules get followed vaguely. Vale (a writing checker) flags it.
+    Ask your agent: "Run `brew install vale`, copy .bkit/templates/.vale.ini to .vale.ini and .bkit/templates/.vale/styles/Bkit/ to .vale/styles/Bkit/, then run `vale sync`."
+    Agent steps: `.bkit/templates.md` § Vale.
+
+ 8. Quick tidy-up on commit (lint-staged)
+    The commit check has nothing to run. Add lint-staged so it tidies just the files you're committing.
+    Why: It formats only the handful of files in each change, in about a second. Without it the commit check either does nothing or is slow enough that people start skipping it.
+    Ask your agent: "Run `pnpm add -D lint-staged prettier` and copy .bkit/templates/lintstagedrc.example.json to .lintstagedrc.json."
+    Agent steps: `.bkit/templates.md` § lint-staged.
+
+ 9. Keep passwords the same everywhere (secrets-sync)
+    Your deployment passwords are updated by hand in each service. Add bkit's sync tool so they're set in one place and copied everywhere.
+    Why: The same password usually lives in several places: your hosting, your database, GitHub. When one falls out of step you get "works for me, broken in production", the slowest kind of bug to find. This keeps them matching and proves it without showing any values.
+    Ask your agent: "Copy .bkit/templates/scripts/secrets/ to scripts/secrets/, fill in scripts/secrets/bkit-secrets.config.mjs for the services this project uses, then run `node scripts/secrets/bkit-secrets.mjs sync --dry-run`."
+    Agent steps: `.bkit/templates.md` § Secrets sync.
+
+ 10. Summarise long sessions earlier (compaction-window)
+    Long sessions only summarise themselves when they're nearly full, so every step re-reads a huge history, and that re-reading is most of what a run costs. Set an earlier summarise point.
+    Why: Each request re-reads the whole session so far. Left at the default, a session grows close to the model's full size before it summarises, and most subagents never summarise at all. An earlier summarise point keeps every request smaller.
+    Caution: Summaries lose some detail. A summarise point set too low can stop agents mid-run. 300,000 tokens is a starting value, not yet checked on a real build.
+    Ask your agent: "For Codex, add `model_auto_compact_token_limit = 300000` at the top of .codex/config.toml, above the first `[section]`."
+    Agent steps: `.bkit/providers.md` § Context compaction. Codex: `model_auto_compact_token_limit = 300000` in `.codex/config.toml`, above the first `[section]` header.
+
+ 11. A map of the code (graphify)
+    Optional: add graphify to keep an up-to-date map of how your code fits together.
+    Why: With a map, agents check what already exists before building it again. Without one, agents and reviews work out the structure from scratch each time. That's slower, and it's easy to miss how one change ripples into another part of the code.
+    Ask your agent: "Run `uv tool install "graphifyy[sql]"`, copy .bkit/templates/scripts/graphify/ to scripts/graphify/ and .bkit/templates/.graphifyignore to .graphifyignore, then add the graph scripts to package.json as listed in .bkit/templates.md § graphify."
+    Agent steps: `.bkit/templates.md` § graphify.
+
+ 12. Project docs (project-docs)
+    Fill the project docs in waves, because each doc reads facts the earlier ones record.
+    Why: Agents read your architecture, testing and security docs before they plan and build. A doc that is missing or still holds the starter text gives them nothing to go on, so they guess from the code each time.
+    Caution: Ignoring either the missing-doc advisory or the unfilled-doc advisory also silences this tip and the other advisory.
+    Ask your agent: "Fill in my project docs in the order of .bkit/templates.md § Project docs — adoption order: copy each missing starter from .bkit/templates/docs/ to docs/, fill it from the repository, and add its row to .agents/docs.md."
+    Agent steps: `.bkit/templates.md` § Project docs — adoption order.
+
+ 13. Readable table changes (prettier-tables)
+    Optional: if your docs have tables, add this so editing one cell doesn't show the whole table as changed.
+    Why: Changing one cell normally reformats the whole table, so a one-word edit looks like a page of changes and reviewers can't see what actually moved.
+    Ask your agent: "Copy .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs to scripts/prettier/ and run `node scripts/prettier/bkit-insert-ignore.mjs`."
+    Agent steps: `.bkit/templates.md` § Prettier tables.
+
+ 14. Tokens for apps opened from the Dock (launchd)
+    On a Mac, apps opened from the Dock don't see your sign-in tokens, so they start signed out even though the same thing works in the terminal. Add bkit's loader.
+    Why: The terminal loads your tokens, but apps started from the Dock or Finder skip that step. This one-time setup gives those apps the tokens too.
+    Ask your agent: "Copy .bkit/templates/scripts/launchd/bkit-launchd-env.sh to scripts/launchd/, .bkit/templates/scripts/launchd/bkit-launchd.env.example to ~/.config/bkit/launchd.env and .bkit/templates/scripts/launchd/bkit-launchd.plist to ~/Library/LaunchAgents/ai.bkit.launchd.plist (fill in its paths), then run `launchctl bootstrap gui/$UID ~/Library/LaunchAgents/ai.bkit.launchd.plist`."
+    Agent steps: `.bkit/templates.md` § Launchd GUI environment.
+
+ ==========================================================
+
+ [bkit-doctor] Wrote .bkit/advisories.md (5 items).

 ❯ .bkit/core/engine/commands/install/doctor.test.ts:461:26
    459|     await runDoctor(new Set(), null);
    460|     const hooksOnlyOut = out();
    461|     expect(hooksOnlyOut).toContain("--- codex host diagnostics ---");
       |                          ^
    462|     expect(hooksOnlyOut).toContain("codex binary: FOUND (/usr/local/bi…
    463|     expect(hooksOnlyOut).toContain(".codex/hooks.json: PRESENT");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/commands/install/doctor.test.ts > runDoctor — antigravity host diagnostics > runDoctor prints cursor host diagnostics when cursor is installed
AssertionError: expected '[bkit-doctor] Running advisory scan (…' to contain '--- cursor host diagnostics ---'

- Expected
+ Received

- --- cursor host diagnostics ---
+ [bkit-doctor] Running advisory scan (no managed-file writes)
+ [bkit-doctor] Payload roots: core=/Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories/.bkit/core shared=/Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories/.bkit/shared templates=/Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories/.bkit/templates
+
+ ==========================================================
+ bkit advisories
+ ==========================================================
+
+ 6 finding(s) — 0 blocker, 6 advisory.
+
+ INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.
+
+ --- 1/6 [advisory] tier2-json-drift ---
+ Detect: .cursor/hooks.json is missing bkit-owned content: missing: version; missing: hooks.sessionStart; missing: hooks.sessionStop; missing: hooks.beforeShellExecution; missing: hooks.preToolUse.
+ Action: Run `pnpm bkit install` to restore the bkit-owned scope. Consumer-only keys outside the template tree will be preserved.
+
+ --- 2/6 [advisory] bkit-not-on-path ---
+ Detect: `bkit` is not on PATH — commands must be run as `pnpm bkit <verb>` or `pnpm exec bkit <verb>`.
+ Action: [bkit] Add a shell alias so you can type `bkit <verb>` directly. Add to ~/.zshrc (or ~/.bashrc), then reload:
+
+     alias bkit='pnpm bkit'
+     source ~/.zshrc
+
+ For `bkit cursor` / `bkit opencode` (GUI app launchers), run from the repo root in
+ an external terminal (Terminal.app / iTerm2) — not from inside the running app.
+
+ --- 3/6 [advisory] tracker-setup-none ---
+ Detect: bkit tracker is not configured (`bkit.tracker.default` absent). Workflows run but every tracker call is a no-op.
+ Action: Optional post-install decision. Run `bkit install --tracker=github` (recommended), `--tracker=linear` or `--tracker=jira` to enable tracker integration. GitHub tracker requires `BKIT_GH_TOKEN` in `.bkit/.env` (fine-grained PAT for one owner, classic PAT across owners). Linear tracker requires `BKIT_LINEAR_API_KEY` in `.bkit/.env`. Jira tracker requires `BKIT_JIRA_API_KEY` in `.bkit/.env` and `bkit.tracker.jira` in package.json. To opt out and silence this advisory, set `bkit.tracker.default` to `"none"` in package.json.
+
+ --- 4/6 [advisory] cloud-secrets-three-locations ---
+ Detect: The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.
+ Action: Set each secret in the required locations:
+
+ 1. **Cursor Cloud Agents**: open `https://cursor.com/dashboard/cloud-agents` → your environment → **Secrets** tab. Add each secret as a **Runtime Secret** (loaded as an env var, redacted from the agent's transcript). Cursor reads `.cursor/Dockerfile` + `.cursor/environment.json` from the repo but secrets come from this dashboard only; the resolved paste-ready values are in `.cursor/bkit-cloud.md` (gitignored).
+
+ **Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.
+
+ Same VALUE in all places.
+
+ --- 5/6 [advisory] project-docs-index-missing ---
+ Detect: .agents/docs.md is absent, so agents have no list of the project's own documents to consult.
+ Action: Run `bkit install` to write .agents/docs.md, then add a row under `## Project Documents` for each project document you keep. Until then agents warn and fall back to repository evidence.
+
+ --- 6/6 [advisory] project-docs-missing ---
+ Detect: No project document covers: docs/areas.md, docs/technology.md, docs/design.md, docs/architecture.md, docs/setup.md, docs/security.md, docs/testing.md, docs/observability.md, docs/data-schema.md, docs/deployments.md, docs/noise.md.
+ Action: Copy the starter for each topic you want from `.bkit/templates/docs/` into `docs/`, fill it in from the repository, and add its row to `## Project Documents` in .agents/docs.md. A document you already keep elsewhere counts: index it with `Equivalent to <recommended path>` in its Scope cell. Skip topics that do not apply. Fill the docs in the order of .bkit/templates.md § Project docs — adoption order.
+
+ --- Setup tips ---
+ Things not set up yet, most useful first. For the person: each tip says what goes wrong today and a sentence to ask your agent. For an AI agent: follow each tip's Agent steps unless the person declines it. Silence a tip by adding its id to `bkit.advisories.ignore` in package.json; `bkit-upgrade` cannot be silenced. Full template catalogue: .bkit/templates.md.
+
+ 1. Connect an issue tracker (tracker)
+    bkit isn't connected to an issue tracker, so it can't read the task it's working on or record what it did. Connect GitHub, Linear or Jira, or switch this tip off if you don't want one.
+    Why: Every workflow starts by reading the issue it's working on and reports progress back to it as it goes. Without a tracker, you have to paste in what the agent should look at each time, and nothing records what changed or why.
+    Ask your agent: "Connect bkit to GitHub Issues: re-run `bkit install` with the tool flags I use plus `--tracker=github` (it records `bkit.tracker.default` in package.json and adds the tracker server to .mcp.json). If I don't want a tracker, set `"issueTracker": "none"` under `bkit` in package.json instead."
+    Agent steps: `.bkit/install.md` § Optional post-install decisions. Opt out: `"bkit": { "tracker": { "default": "none" } }` in `package.json`.
+
+ 2. Let agents look code up directly (serena)
+    Agents are finding code by searching for words, which is slower, costs more, and misses things. Set up Serena so they can look code up directly.
+    Why: Serena lets agents look up code the way your editor does ("where is this defined, and what uses it?") instead of guessing from text search and reading whole files. That means fewer accidental changes, fewer rounds of you correcting them, and lower running costs because they read less. It can only look things up, never change your files.
+    Ask your agent: "Run `brew install uv` and `uv tool install -p 3.13 serena-agent`, copy .bkit/templates/.serena/project.yml to .serena/project.yml and .bkit/templates/scripts/serena/ to scripts/serena/, then add `mcpServers.serena` from scripts/serena/bkit-serena.antigravity.json (`--context ide`) to .cursor/mcp.json (details: .bkit/templates.md § Serena)."
+    Agent steps: `.bkit/templates.md` § Serena.
+
+ 3. Automatic checks on every change (ci-workflow)
+    Nothing checks your changes automatically before they're merged, so broken code can land unnoticed. Add bkit's check workflow.
+    Why: This runs your tests and checks on GitHub every time something changes, and bkit's ship step waits for it to pass before merging. Without it, "shipped" only means "merged", not "checked".
+    Ask your agent: "Copy .bkit/templates/.github/workflows/bkit-ci.yml to .github/workflows/<the file package.json `bkit.testing.ciWorkflow` names; default bkit-ci.yml>, replace `main` and `{{NODE_VERSION}}` in it with my default branch and Node major version, and add the `typecheck`, `lint`, `format:check`, `bkit:lint:prose`, `bkit:slop:delta` and `test` scripts to package.json as listed in .bkit/templates.md § Gate tool scripts."
+    Agent steps: `.bkit/templates.md` § CI workflow and § Gate tool scripts.
+
+ 4. Catch problems before they leave your machine (husky)
+    Mistakes are only caught after changes reach GitHub. Add the local checks so they're caught the moment a change is saved to git.
+    Why: These run the same checks on your own computer, in seconds, whenever a change is committed or pushed. Without them you find out minutes later from a failed build, after the agent has moved on and fixing it costs more.
+    Ask your agent: "Run `pnpm add -D husky`, add `"prepare": "husky"` to the package.json scripts, copy .bkit/templates/.husky/pre-commit and .bkit/templates/.husky/pre-push to .husky/, and run `chmod +x .husky/pre-commit .husky/pre-push`."
+    Agent steps: `.bkit/templates.md` § Git hooks.
+
+ 5. Consistent formatting (prettier)
+    There's no shared formatting setup, so reviews fill up with spacing changes that hide the real ones. Add Prettier with bkit's ignore file.
+    Why: Prettier (a code formatter) makes every file follow the same layout. bkit's ignore file stops it reformatting bkit's own files, which would otherwise show up as false changes every time bkit updates.
+    Ask your agent: "Copy .bkit/templates/prettierignore.example to .prettierignore first, then run `pnpm add -D prettier` and add `"format:check": "prettier --check ."` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § Prettier.
+
+ 6. Catch junk code (slop-scan)
+    Nothing catches the junk code AI tends to write. Add slop-scan so new junk gets flagged before it's merged.
+    Why: Filler and dead code look fine when you skim a change, so they pile up unnoticed until the codebase is hard to trust. slop-scan flags only new problems, so it won't bury you in old ones.
+    Ask your agent: "Run `pnpm add -D slop-scan`, copy .bkit/templates/slop-scan.config.json to slop-scan.config.json and .bkit/templates/scripts/slop/ to scripts/slop/, and add `"lint:slop": "slop-scan scan ."` and `"bkit:slop:delta": "bkit ci slop"` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § slop-scan.
+
+ 7. Keep written docs tight (vale)
+    Nothing checks the project's written docs, so they slowly fill with vague, padded wording that agents then have to read. Add Vale.
+    Why: Agents read your docs and instructions on every run. Padded writing costs time and money every time it's read, and vague rules get followed vaguely. Vale (a writing checker) flags it.
+    Ask your agent: "Run `brew install vale`, copy .bkit/templates/.vale.ini to .vale.ini and .bkit/templates/.vale/styles/Bkit/ to .vale/styles/Bkit/, then run `vale sync`."
+    Agent steps: `.bkit/templates.md` § Vale.
+
+ 8. Quick tidy-up on commit (lint-staged)
+    The commit check has nothing to run. Add lint-staged so it tidies just the files you're committing.
+    Why: It formats only the handful of files in each change, in about a second. Without it the commit check either does nothing or is slow enough that people start skipping it.
+    Ask your agent: "Run `pnpm add -D lint-staged prettier` and copy .bkit/templates/lintstagedrc.example.json to .lintstagedrc.json."
+    Agent steps: `.bkit/templates.md` § lint-staged.
+
+ 9. Keep passwords the same everywhere (secrets-sync)
+    Your deployment passwords are updated by hand in each service. Add bkit's sync tool so they're set in one place and copied everywhere.
+    Why: The same password usually lives in several places: your hosting, your database, GitHub. When one falls out of step you get "works for me, broken in production", the slowest kind of bug to find. This keeps them matching and proves it without showing any values.
+    Ask your agent: "Copy .bkit/templates/scripts/secrets/ to scripts/secrets/, fill in scripts/secrets/bkit-secrets.config.mjs for the services this project uses, then run `node scripts/secrets/bkit-secrets.mjs sync --dry-run`."
+    Agent steps: `.bkit/templates.md` § Secrets sync.
+
+ 10. A map of the code (graphify)
+    Optional: add graphify to keep an up-to-date map of how your code fits together.
+    Why: With a map, agents check what already exists before building it again. Without one, agents and reviews work out the structure from scratch each time. That's slower, and it's easy to miss how one change ripples into another part of the code.
+    Ask your agent: "Run `uv tool install "graphifyy[sql]"`, copy .bkit/templates/scripts/graphify/ to scripts/graphify/ and .bkit/templates/.graphifyignore to .graphifyignore, then add the graph scripts to package.json as listed in .bkit/templates.md § graphify."
+    Agent steps: `.bkit/templates.md` § graphify.
+
+ 11. Project docs (project-docs)
+    Fill the project docs in waves, because each doc reads facts the earlier ones record.
+    Why: Agents read your architecture, testing and security docs before they plan and build. A doc that is missing or still holds the starter text gives them nothing to go on, so they guess from the code each time.
+    Caution: Ignoring either the missing-doc advisory or the unfilled-doc advisory also silences this tip and the other advisory.
+    Ask your agent: "Fill in my project docs in the order of .bkit/templates.md § Project docs — adoption order: copy each missing starter from .bkit/templates/docs/ to docs/, fill it from the repository, and add its row to .agents/docs.md."
+    Agent steps: `.bkit/templates.md` § Project docs — adoption order.
+
+ 12. Readable table changes (prettier-tables)
+    Optional: if your docs have tables, add this so editing one cell doesn't show the whole table as changed.
+    Why: Changing one cell normally reformats the whole table, so a one-word edit looks like a page of changes and reviewers can't see what actually moved.
+    Ask your agent: "Copy .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs to scripts/prettier/ and run `node scripts/prettier/bkit-insert-ignore.mjs`."
+    Agent steps: `.bkit/templates.md` § Prettier tables.
+
+ 13. Cursor editor settings (cursor-files)
+    You use Cursor, but bkit's editor settings aren't added, so files aren't formatted when you save them. Add them.
+    Why: The settings file turns on format-on-save and recommends the project's extensions, so every edit made in Cursor already matches the project's formatting.
+    Ask your agent: "Copy .bkit/templates/.cursor/settings.json to .cursor/settings.json."
+    Agent steps: `.bkit/templates.md` § Cursor.
+
+ 14. Tokens for apps opened from the Dock (launchd)
+    On a Mac, apps opened from the Dock don't see your sign-in tokens, so they start signed out even though the same thing works in the terminal. Add bkit's loader.
+    Why: The terminal loads your tokens, but apps started from the Dock or Finder skip that step. This one-time setup gives those apps the tokens too.
+    Ask your agent: "Copy .bkit/templates/scripts/launchd/bkit-launchd-env.sh to scripts/launchd/, .bkit/templates/scripts/launchd/bkit-launchd.env.example to ~/.config/bkit/launchd.env and .bkit/templates/scripts/launchd/bkit-launchd.plist to ~/Library/LaunchAgents/ai.bkit.launchd.plist (fill in its paths), then run `launchctl bootstrap gui/$UID ~/Library/LaunchAgents/ai.bkit.launchd.plist`."
+    Agent steps: `.bkit/templates.md` § Launchd GUI environment.
+
+ ==========================================================
+
+ [bkit-doctor] Wrote .bkit/advisories.md (6 items).

 ❯ .bkit/core/engine/commands/install/doctor.test.ts:496:22
    494|     await runDoctor(new Set(), null);
    495|     const agentOut = out();
    496|     expect(agentOut).toContain("--- cursor host diagnostics ---");
       |                      ^
    497|     // Two separate lines: `cursor-agent binary: ...` must not satisfy…
    498|     expect(agentOut).toMatch(/^\[bkit-doctor\] cursor-agent binary: NO…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 12 passed (18)
   Start at  18:28:36
   Duration  347ms (tests 39%, import 26%, transform 26%, setup 9%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-EsFomp/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
