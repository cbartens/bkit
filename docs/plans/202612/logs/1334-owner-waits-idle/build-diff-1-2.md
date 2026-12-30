diff --git a/.agents/context.md b/.agents/context.md
index ce4595b3a..b4948c517 100644
--- a/.agents/context.md
+++ b/.agents/context.md
@@ -39,7 +39,7 @@ An unnamed block's artifact leaves out the name segment (`context-runtime-{DEBUG
 
 **Loudness:**
 
-- An `exit 0` self-skip (a missing CLI / token, an API / auth error, or a host unreachable behind Trusted-egress, § Allowed domains) means the source was not checked. Never report it as "no errors".
+- An `exit 0` self-skip (a missing CLI / token, an API / auth error, or an unreachable host) means the source was not checked. Never report it as "no errors".
 - A `TRUNCATED` line means the window was only partly read. Narrate the unread part.
 - Narrate each block as `CHECKED` / `SELF-SKIPPED` / `NOT CONFIGURED`, per context, on every attempt.
 - A self-skip means the source is unavailable.
@@ -115,10 +115,9 @@ Provision block rules:
 
 ## Allowed domains
 
-Cloud sessions (Claude on the web, Codex Cloud, Cursor Cloud Agents) run behind an egress proxy. Without a domain list it reaches package registries and common SDK hosts only. Log-backend / observability API hosts and app domains are not reachable, so cloud `/bkit-debug` gets no runtime logs and e2e cannot reach the deployment. Declare domains in `<!-- allowed-domains:start --> … <!-- allowed-domains:end -->` after `<!-- bkit:end -->`. `bkit install` expands each one to `<domain>` and `*.<domain>`, then:
+bkit's guard refuses a `curl` or `wget` to a domain off the network allowlist once, and the identical retry runs. A listed domain is never refused. The rule is the same locally and in a cloud session, whose own network access is open. Declare domains in `<!-- allowed-domains:start --> … <!-- allowed-domains:end -->` after `<!-- bkit:end -->`.
 
-1. Renders a copy-paste domain list into § Network access of `.claude/bkit-cloud.md`, `.codex/bkit-cloud.md` and `.cursor/bkit-cloud.md`, with the steps to apply it. The list extends the host's defaults and never replaces them.
-2. On `bkit install` and `bkit upgrade`, merges those consumer domains with the stack-agnostic tooling defaults into each host's local permissions: OpenCode `curl`/`wget` allows (in `opencode.json`), Claude `WebFetch` (in `settings.json`), and `.bkit/allowlist.json`, which every host's `bkit-guardrails.cjs` hook reads at runtime (for hosts with no settings-native curl host map). The policy is the same across them. The full matrix is in `.bkit/providers.md` § Network allowlist. bkit never ships Vercel/Supabase/Sentry/etc. into every consumer, only what you list here.
+`bkit install` and `bkit upgrade` expand each one to `<domain>` and `*.<domain>`, and merge them with the stack-agnostic tooling defaults into Claude's `WebFetch` rules (in `settings.json`) and `.bkit/allowlist.json`, which every host's bkit guard reads at runtime. The full matrix is in `.bkit/providers.md` § Network allowlist. bkit never ships Vercel/Supabase/Sentry/etc. into every consumer, only what you list here.
 
 Declare apex domains only, one bare domain per line, with no `#` group headers and no trailing paths.
 
@@ -127,7 +126,6 @@ Declare apex domains only, one bare domain per line, with no `#` group headers a
 - Include every host the context-fetch blocks reach, including the implicit CLI hosts (`vercel` / `gcloud`), plus the app's production and preview / dev domains.
 - Declare only what bkit cannot see: your app and log-backend hosts, and the implicit hosts a CLI-based block reaches (`vercel` / `gcloud`).
 - bkit's own shipped hosts (trackers, registries, agent and provider APIs, the `context=web` search host, and the standards bodies and model makers' prompting guides the audit templates read) are derived from its egress registry. Do not declare them again here.
-- The cloud domain list renders as the derived hosts plus this block. A host of yours that is not declared self-skips with `HTTP 000`.
 - **If** you declare no domain → add `<!-- allowed-domains:none intentional -->` after `<!-- bkit:end -->`.
 - Each `.bkit/templates/context/` file lists the domains its block needs beyond the derived set. Several `allowed-domains` blocks merge.
 
diff --git a/.agents/docs.md b/.agents/docs.md
index 7d350dee1..d07480e9c 100644
--- a/.agents/docs.md
+++ b/.agents/docs.md
@@ -32,7 +32,7 @@
 | `.bkit/cli.md` | ○ | ○ | ○ | ○ | ○ | `bkit` CLI — command contract, `{BKIT}` invocation, verb flags, by hand vs workflow-only. |
 | `.bkit/router.md` | — | — | — | — | — | `bkit-{command}` workflow router — picks the workflow and each host's command file. |
 | `.agents/skills.md` | ○ | ○ | ● | ○ | ○ | Permanent skill registry, installation checks and activation boundaries. |
-| `.agents/context.md` | ○ | ○ | ○ | ● | ○ | How to reach information outside repo — deployment logs, CI runs, e2e evidence, web search, cloud egress allowlist, CLI provisioning. |
+| `.agents/context.md` | ○ | ○ | ○ | ● | ○ | How to reach information outside repo — deployment logs, CI runs, e2e evidence, web search, network allowlist, CLI provisioning. |
 | `docs/decisions.jsonl` | ● | ● | ○ | ○ | ○ | ADRs — what was decided, why, discarded alternatives. Append-only. Rows are strong pointers, decided again each time (`Decision order`). |
 | `docs/knowledge.jsonl` | ○ | ● | ● | ● | ○ | Lessons, traps, post-mortems, gotchas (symptom → root cause → fix). Append-only. |
 | `docs/failures.jsonl` | ○ | ○ | ○ | ○ | ○ | Ledger of discovered bugs. Append-only. |
diff --git a/.agents/plugins/bkit/skills/manage/SKILL.md b/.agents/plugins/bkit/skills/manage/SKILL.md
index 2d9e94c62..237cac0ee 100644
--- a/.agents/plugins/bkit/skills/manage/SKILL.md
+++ b/.agents/plugins/bkit/skills/manage/SKILL.md
@@ -205,6 +205,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Word each predicted question as a condition with a limit. Anything beyond the limit is a new question.
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
      - Close with one line per build: `should run to landing` or `will probably stop at {point}`. Run the builds with no open question first.
+   - Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`.
    - Post one new comment per issue concerned, never in the status comment. Questions on several issues or the whole run go on the parent.
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
diff --git a/.agents/skills/manage/SKILL.md b/.agents/skills/manage/SKILL.md
index 91f089b79..6007c69d0 100644
--- a/.agents/skills/manage/SKILL.md
+++ b/.agents/skills/manage/SKILL.md
@@ -200,6 +200,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Word each predicted question as a condition with a limit. Anything beyond the limit is a new question.
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
      - Close with one line per build: `should run to landing` or `will probably stop at {point}`. Run the builds with no open question first.
+   - Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`.
    - Post one new comment per issue concerned, never in the status comment. Questions on several issues or the whole run go on the parent.
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
diff --git a/.bkit/README.md b/.bkit/README.md
index 0170ba2eb..61912e9fd 100644
--- a/.bkit/README.md
+++ b/.bkit/README.md
@@ -95,7 +95,7 @@ Each template's `Purpose` is its scope. The main ones cover security, privacy, a
 <!-- prettier-ignore -->
 | Tool | Version | Used for |
 | --- | --- | --- |
-| Node | >= 24 (`engines.node`) | Runs the bkit CLI. |
+| Node | >= 24.22.0 (`engines.node`) | Runs the bkit CLI. |
 | `pnpm` | matches `package.json` `packageManager` | Required in every consumer repo, whatever the stack: bkit installs and upgrades itself with pnpm, which makes the repo a pnpm repo. Runs the worktree install (`pnpm install --frozen-lockfile`) and the `bkit:gate:*` scripts. A non-Node stack uses a stub `package.json` whose `bkit:gate:*` scripts wrap the stack's own commands (e.g. `ruff check && pytest`). It also runs the bkit CLI (`bkit install`, or `pnpm tsx .bkit/core/engine/cli.ts` in bkit dev). |
 | `gh` | latest, authenticated | PR create / view / merge in `/bkit-build`, `/bkit-debug`, `/bkit-ship` |
 | `git` >= 2.5 | — | Worktree operations |
@@ -293,7 +293,7 @@ Block updates keep the comment prefixes (`# `, `// `) before the markers.
 | --- | --- | --- | --- |
 | `.agents/{rules,docs,context,skills}.md` | core | `.bkit/core/.agents/` | Tier 2 html-comment (via the core payload pass — not the additive `.agents/` copy). Consumer `context-fetch`, `allowed-domains` and `mcp-servers` blocks live below `bkit:end` in `context.md`; `Project Skills` below `bkit:end` in `skills.md`. |
 | `.bkit/version` | core | package.json version | Written last (partial installs detectable) |
-| `.bkit/allowlist.json` | core | derived from bkit's shipped egress registry, union `.agents/context.md` allowed-domains | Tier 1 (canonical-overwrite). Curl / wget host allowlist every host's `bkit-guardrails.cjs` reads at runtime, plus `fingerprint` (Claude) and `widenedFingerprint` (Cursor and Codex) for cloud allowlist staleness checks. |
+| `.bkit/allowlist.json` | core | derived from bkit's shipped egress registry, union `.agents/context.md` allowed-domains | Tier 1 (canonical-overwrite). Curl / wget host allowlist every host's `bkit-guardrails.cjs` reads at runtime. |
 | `.gitignore` | core | `.bkit/shared/gitignore` | Tier 2 html-comment |
 | `AGENTS.md` | core | `.bkit/core/AGENTS.md` | Tier 2 html-comment |
 | `CLAUDE.md` | claude | `.bkit/shared/CLAUDE.md` | Tier 2 html-comment |
diff --git a/.bkit/allowlist.json b/.bkit/allowlist.json
index 2bb3ec4bb..6ec976f46 100644
--- a/.bkit/allowlist.json
+++ b/.bkit/allowlist.json
@@ -162,7 +162,5 @@
     "*.w3.org",
     "yaml.org",
     "*.yaml.org"
-  ],
-  "fingerprint": "5b7f786f",
-  "widenedFingerprint": "062dad0b"
+  ]
 }
diff --git a/.bkit/cloud.md b/.bkit/cloud.md
index ecf1dd87e..64394b0cf 100644
--- a/.bkit/cloud.md
+++ b/.bkit/cloud.md
@@ -3,7 +3,7 @@
 <!-- bkit:managed v6.4.0 — do not edit; run `bkit upgrade` to refresh -->
 
 > [!CAUTION]
-> **Purpose:** The canonical reference for Claude on the web, Codex Cloud, Cursor Cloud Agents, Antigravity Remote Agents and OpenCode cloud runners. Install writes one setup file per installed host, which holds the steps, the scripts and the resolved keys (§ Generated setup files). This file holds what those files leave out. Environments do not depend on the tracker. Claude, OpenCode and Codex runs dispatch from one unified `bkit-cloud.yml` (one agent per run), and Cursor uses its native triggers. You start Codex Cloud and Antigravity sessions by hand (§ Cloud-agent support matrix).
+> **Purpose:** The canonical reference for Claude on the web, Codex Cloud, Cursor Cloud Agents, Antigravity Remote Agents and OpenCode cloud runners. Install writes one setup file per installed host, which holds the steps and the scripts, and one keys file beside it (§ Generated setup files). This file holds what the setup files leave out. Environments do not depend on the tracker. Claude, OpenCode and Codex runs dispatch from one unified `bkit-cloud.yml` (one agent per run), and Cursor uses its native triggers. You start Codex Cloud and Antigravity sessions by hand (§ Cloud-agent support matrix).
 >
 > **Rules:**
 >
@@ -15,18 +15,20 @@
 
 ## Generated setup files
 
-Open the file for your host and follow it from top to bottom. It covers the environment, the setup or install script, network access, the keys, the final check and how to update.
+Open the setup file for your host and follow it from top to bottom. It covers the environment, the setup or install script, network access, the keys, the final check and how to update. An agent that can control a browser where you are signed in can do most of it: each setup file opens with the message to paste to the agent and the steps that stay yours, such as pasting the keys.
 
 <!-- prettier-ignore -->
-| Host | File | Written by |
+| Host | Setup file | Written by |
 | --- | --- | --- |
 | **Claude on the web** | `.claude/bkit-cloud.md` | `bkit install --claude` |
 | **Codex Cloud** | `.codex/bkit-cloud.md` | `bkit install --codex` |
 | **Cursor Cloud Agents** | `.cursor/bkit-cloud.md` | `bkit install --cursor` |
 | **Antigravity Remote Agents** | `.agents/plugins/bkit/bkit-cloud.md` | `bkit install --antigravity` |
 
-- Each file holds real keys, so it is gitignored and chmod 600. NEVER commit it. Every install and upgrade writes it again, and uninstalling the host deletes it.
-- The keys come from the env files that `.envrc` loads (§ Tokens by session type), and the block is the same for every tracker.
+- The setup file holds no key. The keys are in `.env.bkit-cloud` in the same folder, under `# Needed` and `# Optional`. NEVER commit that file, and paste from it yourself, so that no agent reads it.
+- Both files are gitignored and chmod 600. Every install and upgrade writes them again, and uninstalling the host deletes them.
+- **If** git does not ignore the keys file → bkit does not write it, and names the fix.
+- The keys come from the env files that `.envrc` loads (§ Tokens by session type), and they are the same for every tracker.
 - What differs between the hosts is in `.bkit/providers.md` § Runtime environment (cloud agents).
 
 **Environment IDs:** Record each environment's ID in `package.json` as `bkit.cloud.environments.claude`, `.codex` or `.cursor`. All three are optional strings, and an ID is not a secret. The host's setup file says where to find it. Install and upgrade keep them, and uninstalling a host removes its ID. No bkit command reads them.
@@ -101,7 +103,7 @@ Installation comes in two halves:
 
 **Failed provision recipes:** Every host runs each `context-fetch:provision` recipe on its own. The Claude, Codex and Antigravity scripts run them inline, and the Claude session hook and the Cursor `install` run them through `bkit context provision`. A failing recipe never fails setup. Setup names it, with its last error line, in the setup log and in the closing `cloud setup done` line, and lists it in `.bkit/.unavailable`, one `<name>: <reason>` line per recipe. The file is removed when no recipe fails. The Claude session hook prints that file into the session's context, and `.agents/rules.md` § Cloud setup gaps tells every agent to read it.
 
-**Network list fingerprint:** bkit cannot read a host's network settings, so a pasted list is your own statement. `BKIT_CLOUD_ALLOWLIST_FINGERPRINT`, part of the pasted keys on Claude, Codex and Cursor, records which list you pasted. Setup compares it with `.bkit/allowlist.json` (`fingerprint` on Claude, `widenedFingerprint` on Cursor and Codex) and warns, without blocking, when it is unset, malformed or stale. After any `allowed-domains` change, run `bkit upgrade`, then paste the list and the fingerprint again. Antigravity has no fingerprint, because Google documents no network list.
+**Network access:** Every host's network is open, as on a local machine: **Full** on Claude, **Allow unrestricted internet access** on Codex, **Allow all sites** on Cursor. Antigravity documents no domain setting. bkit's guard, not the host, checks domains: it refuses a `curl` or `wget` to a domain off `.bkit/allowlist.json` once, and the identical retry runs (`.bkit/providers.md` § Network allowlist). Where a host does not run bkit's hooks, as in Codex Cloud, no check happens; keep the network open there too.
 
 # Claude on the web
 
@@ -110,20 +112,20 @@ Setup steps: `.claude/bkit-cloud.md`.
 ## In-repo side
 
 - `.claude/hooks/bkit-preflight.sh` — the tracker opt-in guard plus the rules-read advisory, as one JSON document (`.bkit/providers.md` § Rules-read advisory). When the tracker issue ID env var is unset, as in an IDE session, it prints the advisory alone and exits 0. On Claude a non-zero exit is informational only, because `SessionStart` cannot block. The agent reads the `HARD STOP` text from `additionalContext`.
-- `.claude/hooks/bkit-cloud-bootstrap.sh` — when `CLAUDE_CODE_REMOTE=true`, runs `pnpm install --frozen-lockfile` and `vale sync`, then gh auth, then context-fetch CLI provisioning through the just-installed bkit (`bkit context provision`). When bkit is missing, it skips provisioning with a loud log line. Its warnings, the fingerprint comparison included, go to stdout and so into the session's context; a malformed fingerprint value is never printed. Locally the hook does nothing. `bkit check` reports `cloud-bootstrap-fingerprint-missing` when an adopted copy never reads the variable.
+- `.claude/hooks/bkit-cloud-bootstrap.sh` — when `CLAUDE_CODE_REMOTE=true`, runs `pnpm install --frozen-lockfile` and `vale sync`, then gh auth, then context-fetch CLI provisioning through the just-installed bkit (`bkit context provision`). When bkit is missing, it skips provisioning with a loud log line. Its provisioning warnings go to stdout and so into the session's context. Locally the hook does nothing.
 - Both are registered in `.claude/settings.json` under `hooks.SessionStart`. They ship with the repo, so do not paste them into the app.
 
 ## What the setup file fills in
 
 ### Network access
 
-The file uses **Limited** with **Allow package managers** and a list of domains. The list carries bkit's own hosts (trackers, registries, agent and provider APIs, and the search host a `context=web` block calls), so a repo needs it even when it declares no `allowed-domains`. Declare only what bkit cannot see (`.agents/context.md` § Allowed domains). A host that is not on the list is unreachable, so a cloud `/bkit-debug` gets no runtime logs and e2e tests cannot reach the deployment. Use **Full** only for open-internet tasks.
+The file uses **Full**, so a session reaches any domain and there is no list to paste. Declare your app and log-backend domains in `allowed-domains` (`.agents/context.md` § Allowed domains), so that the guard does not refuse the first call to them.
 
 ### Setup script
 
 Paste the script from the file, not a hand-copied snippet, because a stale copy drifts.
 
-- **`# cache-bust <date>-<n>`** is the first line, and `bkit install` / `bkit upgrade` stamp it again. Claude saves the finished machine and reuses it until the script or the allowed domains change, or for roughly two days. A new stamp forces a fresh machine on the next paste, which picks up any unpinned tool a `context-fetch:provision` recipe installs. Do not edit the line by hand.
+- **`# cache-bust <date>-<n>`** is the first line, and `bkit install` / `bkit upgrade` stamp it again. Claude saves the finished machine and reuses it until the script or the network access changes, or for roughly two days. A new stamp forces a fresh machine on the next paste, which picks up any unpinned tool a `context-fetch:provision` recipe installs. Do not edit the line by hand.
 - Changing the environment variables or an in-repo hook does not run the script again.
 - `pnpm install` and `vale sync` are not in the script. They belong in `.claude/hooks/bkit-cloud-bootstrap.sh`, so a resumed session picks up a changed lockfile or styles.
 
@@ -149,7 +151,7 @@ Auto mode drops a blanket `Bash(*)` on entry, while narrow rows survive, so clou
 
 ### Environment variables
 
-`BKIT_GH_TOKEN` is the minimum on every host. Tracker keys (`BKIT_LINEAR_API_KEY`, `BKIT_JIRA_API_KEY`) join the block whenever `.envrc` resolves them.
+`BKIT_GH_TOKEN` is the minimum on every host. Tracker keys (`BKIT_LINEAR_API_KEY`, `BKIT_JIRA_API_KEY`) join the keys file whenever `.envrc` resolves them.
 
 Context-fetch blocks in `.agents/context.md` can need operator tokens of their own, for example `VERCEL_TOKEN` or `SUPABASE_ACCESS_TOKEN`. Keep those out of `.bkit/.env`, which is for bkit and agent tooling only. Each block's CLI installs from its `context-fetch:provision` sibling.
 
@@ -198,9 +200,9 @@ Token management by session type:
   direnv allow
   ```
 
-- **Cloud sessions** — `.bkit/.env` is absent in cloud machines. Set the same names in the host's settings, from the **Needed** block of its setup file (§ Generated setup files).
+- **Cloud sessions** — `.bkit/.env` is absent in cloud machines. Set the same names in the host's settings, from the lines under `# Needed` in its keys file (§ Generated setup files).
 
-**Beyond bkit tokens:** bkit fills the block from the env files that `.envrc` loads (for example `.bkit/.env`, then the app's `.env.local`):
+**Beyond bkit tokens:** bkit fills the keys file from the env files that `.envrc` loads (for example `.bkit/.env`, then the app's `.env.local`):
 
 - **Every var `.envrc` `unset`s is dropped.** These are kept out of the repo shell on purpose (for example prod cache creds that flip unit tests off the mock branch, or a project ref that mis-names the local stack), and they have no place in the cloud env.
 - **Session-hijacking keys are dropped, notably `BKIT_ANTHROPIC_API_KEY`.** It redirects Claude model calls onto API-key billing instead of the subscription. Do not add any other var that re-points the agent's own auth.
@@ -283,7 +285,7 @@ The build files and hooks live in the repo under `.cursor/`. The saved environme
 | File | Role | bkit ownership |
 | --- | --- | --- |
 | `.cursor/Dockerfile` | Cloud image — vale + gh + Node 24 (template default) + pnpm (corepack-pinned); Node, gh and vale are version-pinned and sha256-checked; links in `~/.local/bin` make agent shells use the pinned Node; browsers etc. added by the consumer | Template: copy from `.bkit/templates/.cursor/Dockerfile`; yours after |
-| `.cursor/environment.json` | Build pointer + `install` command, run in each Build (writes the `.bkit/.runtime-cursor` marker + `pnpm install --frozen-lockfile` + `vale sync` if `.vale.ini` + `pnpm exec bkit context provision`) | Template: copy from `.bkit/templates/.cursor/environment.json`; yours after |
+| `.cursor/environment.json` | Build pointer + `install` command, run in each Build (puts `/usr/local/bin` first on `PATH`, so that pnpm runs on the image's pinned Node and not on Cursor's own + writes the `.bkit/.runtime-cursor` marker + `pnpm install --frozen-lockfile` + `vale sync` if `.vale.ini` + `pnpm exec bkit context provision`) | Template: copy from `.bkit/templates/.cursor/environment.json`; yours after |
 | `.cursor/hooks.json` | Wires `sessionStart` → `bkit-preflight.sh` (`failClosed: true`) | Tier 2 contained JSON |
 | `.cursor/hooks/bkit-preflight.sh` | Tracker opt-in guard — `bkit:auto` label + non-terminal status — plus the rules-read advisory (`.bkit/providers.md` § Rules-read advisory). IDE session → the advisory alone, exit 0 | Tier 2 contained (bkit:start / end markers) |
 
@@ -379,7 +381,7 @@ Each repo gets its own Claude environment, named after the repo. The reason is s
 Shared across repos (copy, don't re-derive), non-secret only:
 
 - **Setup script** — generic binaries only (Node, vale, gh, jq, pnpm via corepack). The repo-specific install is left to the committed `bkit-cloud-bootstrap.sh` (lockfile → `pnpm install`, `.vale.ini` → `vale sync`). One body fits every repo.
-- **bkit baseline token name** (`BKIT_GH_TOKEN`) + **network level** (**Limited**) — the same everywhere, while the values differ. The repo's other env vars are not shared (§ Tokens by session type).
+- **bkit baseline token name** (`BKIT_GH_TOKEN`) + **network level** (**Full**) — the same everywhere, while the values differ. The repo's other env vars are not shared (§ Tokens by session type).
 - **Non-secret selectors** (`VERCEL_SCOPE`, `SUPABASE_PROJECT_ID`) stay committed in the repo (§ Tokens by session type), never in the dashboard.
 
 ## Codex and Antigravity — one environment per repo
diff --git a/.bkit/core/.agents/context.md b/.bkit/core/.agents/context.md
index 15ebda470..8e57c83af 100644
--- a/.bkit/core/.agents/context.md
+++ b/.bkit/core/.agents/context.md
@@ -39,7 +39,7 @@ An unnamed block's artifact leaves out the name segment (`context-runtime-{DEBUG
 
 **Loudness:**
 
-- An `exit 0` self-skip (a missing CLI / token, an API / auth error, or a host unreachable behind Trusted-egress, § Allowed domains) means the source was not checked. Never report it as "no errors".
+- An `exit 0` self-skip (a missing CLI / token, an API / auth error, or an unreachable host) means the source was not checked. Never report it as "no errors".
 - A `TRUNCATED` line means the window was only partly read. Narrate the unread part.
 - Narrate each block as `CHECKED` / `SELF-SKIPPED` / `NOT CONFIGURED`, per context, on every attempt.
 - A self-skip means the source is unavailable.
@@ -115,10 +115,9 @@ Provision block rules:
 
 ## Allowed domains
 
-Cloud sessions (Claude on the web, Codex Cloud, Cursor Cloud Agents) run behind an egress proxy. Without a domain list it reaches package registries and common SDK hosts only. Log-backend / observability API hosts and app domains are not reachable, so cloud `/bkit-debug` gets no runtime logs and e2e cannot reach the deployment. Declare domains in `<!-- allowed-domains:start --> … <!-- allowed-domains:end -->` after `<!-- bkit:end -->`. `bkit install` expands each one to `<domain>` and `*.<domain>`, then:
+bkit's guard refuses a `curl` or `wget` to a domain off the network allowlist once, and the identical retry runs. A listed domain is never refused. The rule is the same locally and in a cloud session, whose own network access is open. Declare domains in `<!-- allowed-domains:start --> … <!-- allowed-domains:end -->` after `<!-- bkit:end -->`.
 
-1. Renders a copy-paste domain list into § Network access of `.claude/bkit-cloud.md`, `.codex/bkit-cloud.md` and `.cursor/bkit-cloud.md`, with the steps to apply it. The list extends the host's defaults and never replaces them.
-2. On `bkit install` and `bkit upgrade`, merges those consumer domains with the stack-agnostic tooling defaults into each host's local permissions: OpenCode `curl`/`wget` allows (in `opencode.json`), Claude `WebFetch` (in `settings.json`), and `.bkit/allowlist.json`, which every host's `bkit-guardrails.cjs` hook reads at runtime (for hosts with no settings-native curl host map). The policy is the same across them. The full matrix is in `.bkit/providers.md` § Network allowlist. bkit never ships Vercel/Supabase/Sentry/etc. into every consumer, only what you list here.
+`bkit install` and `bkit upgrade` expand each one to `<domain>` and `*.<domain>`, and merge them with the stack-agnostic tooling defaults into Claude's `WebFetch` rules (in `settings.json`) and `.bkit/allowlist.json`, which every host's bkit guard reads at runtime. The full matrix is in `.bkit/providers.md` § Network allowlist. bkit never ships Vercel/Supabase/Sentry/etc. into every consumer, only what you list here.
 
 Declare apex domains only, one bare domain per line, with no `#` group headers and no trailing paths.
 
@@ -127,7 +126,6 @@ Declare apex domains only, one bare domain per line, with no `#` group headers a
 - Include every host the context-fetch blocks reach, including the implicit CLI hosts (`vercel` / `gcloud`), plus the app's production and preview / dev domains.
 - Declare only what bkit cannot see: your app and log-backend hosts, and the implicit hosts a CLI-based block reaches (`vercel` / `gcloud`).
 - bkit's own shipped hosts (trackers, registries, agent and provider APIs, the `context=web` search host, and the standards bodies and model makers' prompting guides the audit templates read) are derived from its egress registry. Do not declare them again here.
-- The cloud domain list renders as the derived hosts plus this block. A host of yours that is not declared self-skips with `HTTP 000`.
 - **If** you declare no domain → add `<!-- allowed-domains:none intentional -->` after `<!-- bkit:end -->`.
 - Each `.bkit/templates/context/` file lists the domains its block needs beyond the derived set. Several `allowed-domains` blocks merge.
 
diff --git a/.bkit/core/.agents/docs.md b/.bkit/core/.agents/docs.md
index be5fac25b..a0e8fe26d 100644
--- a/.bkit/core/.agents/docs.md
+++ b/.bkit/core/.agents/docs.md
@@ -32,7 +32,7 @@
 | `.bkit/cli.md` | ○ | ○ | ○ | ○ | ○ | `bkit` CLI — command contract, `{BKIT}` invocation, verb flags, by hand vs workflow-only. |
 | `.bkit/router.md` | — | — | — | — | — | `bkit-{command}` workflow router — picks the workflow and each host's command file. |
 | `.agents/skills.md` | ○ | ○ | ● | ○ | ○ | Permanent skill registry, installation checks and activation boundaries. |
-| `.agents/context.md` | ○ | ○ | ○ | ● | ○ | How to reach information outside repo — deployment logs, CI runs, e2e evidence, web search, cloud egress allowlist, CLI provisioning. |
+| `.agents/context.md` | ○ | ○ | ○ | ● | ○ | How to reach information outside repo — deployment logs, CI runs, e2e evidence, web search, network allowlist, CLI provisioning. |
 | `docs/decisions.jsonl` | ● | ● | ○ | ○ | ○ | ADRs — what was decided, why, discarded alternatives. Append-only. Rows are strong pointers, decided again each time (`Decision order`). |
 | `docs/knowledge.jsonl` | ○ | ● | ● | ● | ○ | Lessons, traps, post-mortems, gotchas (symptom → root cause → fix). Append-only. |
 | `docs/failures.jsonl` | ○ | ○ | ○ | ○ | ○ | Ledger of discovered bugs. Append-only. |
diff --git a/.bkit/core/.bkit/README.md b/.bkit/core/.bkit/README.md
index 33894615a..6825d7784 100644
--- a/.bkit/core/.bkit/README.md
+++ b/.bkit/core/.bkit/README.md
@@ -95,7 +95,7 @@ Each template's `Purpose` is its scope. The main ones cover security, privacy, a
 <!-- prettier-ignore -->
 | Tool | Version | Used for |
 | --- | --- | --- |
-| Node | >= 24 (`engines.node`) | Runs the bkit CLI. |
+| Node | >= 24.22.0 (`engines.node`) | Runs the bkit CLI. |
 | `pnpm` | matches `package.json` `packageManager` | Required in every consumer repo, whatever the stack: bkit installs and upgrades itself with pnpm, which makes the repo a pnpm repo. Runs the worktree install (`pnpm install --frozen-lockfile`) and the `bkit:gate:*` scripts. A non-Node stack uses a stub `package.json` whose `bkit:gate:*` scripts wrap the stack's own commands (e.g. `ruff check && pytest`). It also runs the bkit CLI (`bkit install`, or `pnpm tsx .bkit/core/engine/cli.ts` in bkit dev). |
 | `gh` | latest, authenticated | PR create / view / merge in `/bkit-build`, `/bkit-debug`, `/bkit-ship` |
 | `git` >= 2.5 | — | Worktree operations |
@@ -293,7 +293,7 @@ Block updates keep the comment prefixes (`# `, `// `) before the markers.
 | --- | --- | --- | --- |
 | `.agents/{rules,docs,context,skills}.md` | core | `.bkit/core/.agents/` | Tier 2 html-comment (via the core payload pass — not the additive `.agents/` copy). Consumer `context-fetch`, `allowed-domains` and `mcp-servers` blocks live below `bkit:end` in `context.md`; `Project Skills` below `bkit:end` in `skills.md`. |
 | `.bkit/version` | core | package.json version | Written last (partial installs detectable) |
-| `.bkit/allowlist.json` | core | derived from bkit's shipped egress registry, union `.agents/context.md` allowed-domains | Tier 1 (canonical-overwrite). Curl / wget host allowlist every host's `bkit-guardrails.cjs` reads at runtime, plus `fingerprint` (Claude) and `widenedFingerprint` (Cursor and Codex) for cloud allowlist staleness checks. |
+| `.bkit/allowlist.json` | core | derived from bkit's shipped egress registry, union `.agents/context.md` allowed-domains | Tier 1 (canonical-overwrite). Curl / wget host allowlist every host's `bkit-guardrails.cjs` reads at runtime. |
 | `.gitignore` | core | `.bkit/shared/gitignore` | Tier 2 html-comment |
 | `AGENTS.md` | core | `.bkit/core/AGENTS.md` | Tier 2 html-comment |
 | `CLAUDE.md` | claude | `.bkit/shared/CLAUDE.md` | Tier 2 html-comment |
diff --git a/.bkit/core/.bkit/cloud.md b/.bkit/core/.bkit/cloud.md
index e39ad12ab..d4fba5fd1 100644
--- a/.bkit/core/.bkit/cloud.md
+++ b/.bkit/core/.bkit/cloud.md
@@ -3,7 +3,7 @@
 {{BKIT_MANAGED_MARKER}}
 
 > [!CAUTION]
-> **Purpose:** The canonical reference for Claude on the web, Codex Cloud, Cursor Cloud Agents, Antigravity Remote Agents and OpenCode cloud runners. Install writes one setup file per installed host, which holds the steps, the scripts and the resolved keys (§ Generated setup files). This file holds what those files leave out. Environments do not depend on the tracker. Claude, OpenCode and Codex runs dispatch from one unified `bkit-cloud.yml` (one agent per run), and Cursor uses its native triggers. You start Codex Cloud and Antigravity sessions by hand (§ Cloud-agent support matrix).
+> **Purpose:** The canonical reference for Claude on the web, Codex Cloud, Cursor Cloud Agents, Antigravity Remote Agents and OpenCode cloud runners. Install writes one setup file per installed host, which holds the steps and the scripts, and one keys file beside it (§ Generated setup files). This file holds what the setup files leave out. Environments do not depend on the tracker. Claude, OpenCode and Codex runs dispatch from one unified `bkit-cloud.yml` (one agent per run), and Cursor uses its native triggers. You start Codex Cloud and Antigravity sessions by hand (§ Cloud-agent support matrix).
 >
 > **Rules:**
 >
@@ -15,18 +15,20 @@
 
 ## Generated setup files
 
-Open the file for your host and follow it from top to bottom. It covers the environment, the setup or install script, network access, the keys, the final check and how to update.
+Open the setup file for your host and follow it from top to bottom. It covers the environment, the setup or install script, network access, the keys, the final check and how to update. An agent that can control a browser where you are signed in can do most of it: each setup file opens with the message to paste to the agent and the steps that stay yours, such as pasting the keys.
 
 <!-- prettier-ignore -->
-| Host | File | Written by |
+| Host | Setup file | Written by |
 | --- | --- | --- |
 | **Claude on the web** | `.claude/bkit-cloud.md` | `bkit install --claude` |
 | **Codex Cloud** | `.codex/bkit-cloud.md` | `bkit install --codex` |
 | **Cursor Cloud Agents** | `.cursor/bkit-cloud.md` | `bkit install --cursor` |
 | **Antigravity Remote Agents** | `.agents/plugins/bkit/bkit-cloud.md` | `bkit install --antigravity` |
 
-- Each file holds real keys, so it is gitignored and chmod 600. NEVER commit it. Every install and upgrade writes it again, and uninstalling the host deletes it.
-- The keys come from the env files that `.envrc` loads (§ Tokens by session type), and the block is the same for every tracker.
+- The setup file holds no key. The keys are in `.env.bkit-cloud` in the same folder, under `# Needed` and `# Optional`. NEVER commit that file, and paste from it yourself, so that no agent reads it.
+- Both files are gitignored and chmod 600. Every install and upgrade writes them again, and uninstalling the host deletes them.
+- **If** git does not ignore the keys file → bkit does not write it, and names the fix.
+- The keys come from the env files that `.envrc` loads (§ Tokens by session type), and they are the same for every tracker.
 - What differs between the hosts is in `.bkit/providers.md` § Runtime environment (cloud agents).
 
 **Environment IDs:** Record each environment's ID in `package.json` as `bkit.cloud.environments.claude`, `.codex` or `.cursor`. All three are optional strings, and an ID is not a secret. The host's setup file says where to find it. Install and upgrade keep them, and uninstalling a host removes its ID. No bkit command reads them.
@@ -101,7 +103,7 @@ Installation comes in two halves:
 
 **Failed provision recipes:** Every host runs each `context-fetch:provision` recipe on its own. The Claude, Codex and Antigravity scripts run them inline, and the Claude session hook and the Cursor `install` run them through `bkit context provision`. A failing recipe never fails setup. Setup names it, with its last error line, in the setup log and in the closing `cloud setup done` line, and lists it in `.bkit/.unavailable`, one `<name>: <reason>` line per recipe. The file is removed when no recipe fails. The Claude session hook prints that file into the session's context, and `.agents/rules.md` § Cloud setup gaps tells every agent to read it.
 
-**Network list fingerprint:** bkit cannot read a host's network settings, so a pasted list is your own statement. `BKIT_CLOUD_ALLOWLIST_FINGERPRINT`, part of the pasted keys on Claude, Codex and Cursor, records which list you pasted. Setup compares it with `.bkit/allowlist.json` (`fingerprint` on Claude, `widenedFingerprint` on Cursor and Codex) and warns, without blocking, when it is unset, malformed or stale. After any `allowed-domains` change, run `bkit upgrade`, then paste the list and the fingerprint again. Antigravity has no fingerprint, because Google documents no network list.
+**Network access:** Every host's network is open, as on a local machine: **Full** on Claude, **Allow unrestricted internet access** on Codex, **Allow all sites** on Cursor. Antigravity documents no domain setting. bkit's guard, not the host, checks domains: it refuses a `curl` or `wget` to a domain off `.bkit/allowlist.json` once, and the identical retry runs (`.bkit/providers.md` § Network allowlist). Where a host does not run bkit's hooks, as in Codex Cloud, no check happens; keep the network open there too.
 
 # Claude on the web
 
@@ -110,20 +112,20 @@ Setup steps: `.claude/bkit-cloud.md`.
 ## In-repo side
 
 - `.claude/hooks/bkit-preflight.sh` — the tracker opt-in guard plus the rules-read advisory, as one JSON document (`.bkit/providers.md` § Rules-read advisory). When the tracker issue ID env var is unset, as in an IDE session, it prints the advisory alone and exits 0. On Claude a non-zero exit is informational only, because `SessionStart` cannot block. The agent reads the `HARD STOP` text from `additionalContext`.
-- `.claude/hooks/bkit-cloud-bootstrap.sh` — when `CLAUDE_CODE_REMOTE=true`, runs `pnpm install --frozen-lockfile` and `vale sync`, then gh auth, then context-fetch CLI provisioning through the just-installed bkit (`bkit context provision`). When bkit is missing, it skips provisioning with a loud log line. Its warnings, the fingerprint comparison included, go to stdout and so into the session's context; a malformed fingerprint value is never printed. Locally the hook does nothing. `bkit check` reports `cloud-bootstrap-fingerprint-missing` when an adopted copy never reads the variable.
+- `.claude/hooks/bkit-cloud-bootstrap.sh` — when `CLAUDE_CODE_REMOTE=true`, runs `pnpm install --frozen-lockfile` and `vale sync`, then gh auth, then context-fetch CLI provisioning through the just-installed bkit (`bkit context provision`). When bkit is missing, it skips provisioning with a loud log line. Its provisioning warnings go to stdout and so into the session's context. Locally the hook does nothing.
 - Both are registered in `.claude/settings.json` under `hooks.SessionStart`. They ship with the repo, so do not paste them into the app.
 
 ## What the setup file fills in
 
 ### Network access
 
-The file uses **Limited** with **Allow package managers** and a list of domains. The list carries bkit's own hosts (trackers, registries, agent and provider APIs, and the search host a `context=web` block calls), so a repo needs it even when it declares no `allowed-domains`. Declare only what bkit cannot see (`.agents/context.md` § Allowed domains). A host that is not on the list is unreachable, so a cloud `/bkit-debug` gets no runtime logs and e2e tests cannot reach the deployment. Use **Full** only for open-internet tasks.
+The file uses **Full**, so a session reaches any domain and there is no list to paste. Declare your app and log-backend domains in `allowed-domains` (`.agents/context.md` § Allowed domains), so that the guard does not refuse the first call to them.
 
 ### Setup script
 
 Paste the script from the file, not a hand-copied snippet, because a stale copy drifts.
 
-- **`# cache-bust <date>-<n>`** is the first line, and `bkit install` / `bkit upgrade` stamp it again. Claude saves the finished machine and reuses it until the script or the allowed domains change, or for roughly two days. A new stamp forces a fresh machine on the next paste, which picks up any unpinned tool a `context-fetch:provision` recipe installs. Do not edit the line by hand.
+- **`# cache-bust <date>-<n>`** is the first line, and `bkit install` / `bkit upgrade` stamp it again. Claude saves the finished machine and reuses it until the script or the network access changes, or for roughly two days. A new stamp forces a fresh machine on the next paste, which picks up any unpinned tool a `context-fetch:provision` recipe installs. Do not edit the line by hand.
 - Changing the environment variables or an in-repo hook does not run the script again.
 - `pnpm install` and `vale sync` are not in the script. They belong in `.claude/hooks/bkit-cloud-bootstrap.sh`, so a resumed session picks up a changed lockfile or styles.
 
@@ -149,7 +151,7 @@ Auto mode drops a blanket `Bash(*)` on entry, while narrow rows survive, so clou
 
 ### Environment variables
 
-`BKIT_GH_TOKEN` is the minimum on every host. Tracker keys (`BKIT_LINEAR_API_KEY`, `BKIT_JIRA_API_KEY`) join the block whenever `.envrc` resolves them.
+`BKIT_GH_TOKEN` is the minimum on every host. Tracker keys (`BKIT_LINEAR_API_KEY`, `BKIT_JIRA_API_KEY`) join the keys file whenever `.envrc` resolves them.
 
 Context-fetch blocks in `.agents/context.md` can need operator tokens of their own, for example `VERCEL_TOKEN` or `SUPABASE_ACCESS_TOKEN`. Keep those out of `.bkit/.env`, which is for bkit and agent tooling only. Each block's CLI installs from its `context-fetch:provision` sibling.
 
@@ -198,9 +200,9 @@ Token management by session type:
   direnv allow
   ```
 
-- **Cloud sessions** — `.bkit/.env` is absent in cloud machines. Set the same names in the host's settings, from the **Needed** block of its setup file (§ Generated setup files).
+- **Cloud sessions** — `.bkit/.env` is absent in cloud machines. Set the same names in the host's settings, from the lines under `# Needed` in its keys file (§ Generated setup files).
 
-**Beyond bkit tokens:** bkit fills the block from the env files that `.envrc` loads (for example `.bkit/.env`, then the app's `.env.local`):
+**Beyond bkit tokens:** bkit fills the keys file from the env files that `.envrc` loads (for example `.bkit/.env`, then the app's `.env.local`):
 
 - **Every var `.envrc` `unset`s is dropped.** These are kept out of the repo shell on purpose (for example prod cache creds that flip unit tests off the mock branch, or a project ref that mis-names the local stack), and they have no place in the cloud env.
 - **Session-hijacking keys are dropped, notably `BKIT_ANTHROPIC_API_KEY`.** It redirects Claude model calls onto API-key billing instead of the subscription. Do not add any other var that re-points the agent's own auth.
@@ -283,7 +285,7 @@ The build files and hooks live in the repo under `.cursor/`. The saved environme

<!-- prettier-ignore -->
 | File | Role | bkit ownership |
 | --- | --- | --- |
 | `.cursor/Dockerfile` | Cloud image — vale + gh + Node 24 (template default) + pnpm (corepack-pinned); Node, gh and vale are version-pinned and sha256-checked; links in `~/.local/bin` make agent shells use the pinned Node; browsers etc. added by the consumer | Template: copy from `.bkit/templates/.cursor/Dockerfile`; yours after |
-| `.cursor/environment.json` | Build pointer + `install` command, run in each Build (writes the `.bkit/.runtime-cursor` marker + `pnpm install --frozen-lockfile` + `vale sync` if `.vale.ini` + `pnpm exec bkit context provision`) | Template: copy from `.bkit/templates/.cursor/environment.json`; yours after |
+| `.cursor/environment.json` | Build pointer + `install` command, run in each Build (puts `/usr/local/bin` first on `PATH`, so that pnpm runs on the image's pinned Node and not on Cursor's own + writes the `.bkit/.runtime-cursor` marker + `pnpm install --frozen-lockfile` + `vale sync` if `.vale.ini` + `pnpm exec bkit context provision`) | Template: copy from `.bkit/templates/.cursor/environment.json`; yours after |
 | `.cursor/hooks.json` | Wires `sessionStart` → `bkit-preflight.sh` (`failClosed: true`) | Tier 2 contained JSON |
 | `.cursor/hooks/bkit-preflight.sh` | Tracker opt-in guard — `bkit:auto` label + non-terminal status — plus the rules-read advisory (`.bkit/providers.md` § Rules-read advisory). IDE session → the advisory alone, exit 0 | Tier 2 contained (bkit:start / end markers) |
 
@@ -379,7 +381,7 @@ Each repo gets its own Claude environment, named after the repo. The reason is s
 Shared across repos (copy, don't re-derive), non-secret only:
 
 - **Setup script** — generic binaries only (Node, vale, gh, jq, pnpm via corepack). The repo-specific install is left to the committed `bkit-cloud-bootstrap.sh` (lockfile → `pnpm install`, `.vale.ini` → `vale sync`). One body fits every repo.
-- **bkit baseline token name** (`BKIT_GH_TOKEN`) + **network level** (**Limited**) — the same everywhere, while the values differ. The repo's other env vars are not shared (§ Tokens by session type).
+- **bkit baseline token name** (`BKIT_GH_TOKEN`) + **network level** (**Full**) — the same everywhere, while the values differ. The repo's other env vars are not shared (§ Tokens by session type).
 - **Non-secret selectors** (`VERCEL_SCOPE`, `SUPABASE_PROJECT_ID`) stay committed in the repo (§ Tokens by session type), never in the dashboard.
 
 ## Codex and Antigravity — one environment per repo
diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 290cddffb..e512632b8 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -159,7 +159,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 | `knowledge` | `key`, `summary`, `description?`, `rootCause?`, `remediation?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
 | `decision` | `key`, `summary`, `description?`, `rationale?`, `alternatives?`, `status:"ACTIVE"\|"SUPERSEDED"?`, `decided?:{by, step?, goal?}` (`by` `owner` or `agent`, filled by the engine from the writer; `step` the `Decision order` step; `goal` the goal, when one decided). |
 | `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions, compactionRulesRereads?}, main:{turns, tokens, context:{peak}, compactions, compactionRulesRereads?, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `compactionRulesRereads` = compactions followed by a `.agents/rules.md` read before the next compaction, `<= compactions` and summed across `main` and `agents.byAgent[*].usage`; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Cursor, or an Antigravity call naming no step with a time); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
-| `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer` status rows, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
+| `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer`, or `decision-answer` by `owner\|manager` without `why: rerun`, whichever comes first, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
 | `feature` | `key` (the FID), `category` (§ Categories), `summary`, `description`, `status:"DESIGNED"\|"PLANNED"\|"BUILT"\|"DEBUGGED"\|"SHIPPED"\|"ABANDONED"` (required — no severity; see `docs/roadmap.md`), `shippedAt:number?` (§ Ship Date). |
 
 ## Who Wrote It — `by.step` vs `by.subagent` vs `by.model`
@@ -437,7 +437,7 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
 - A `directed-signoff` row records what was said and never ticks a box or satisfies a human sign-off gate.
 - `redTest` names the test that fails before a code fix, or `none` for a docs or help-text fix.
 - Write one row per commit. Every row of one episode carries the same `episode`, so counters group distinct `episode` values rather than rows.
-- `owner-pause` and `owner-answer` stay hand-written under their exact names because the engine reads them to measure owner wait time. `owner-answer` accepts an optional `by` (`owner|manager`), and a row without it means `owner`.
+- `owner-pause` and `owner-answer` stay hand-written under their exact names because the engine reads them to measure owner wait time. A wait also ends at the first `decision-answer` by `owner` or `manager`, other than an automatic re-run (`why: rerun`), when that row comes first. `owner-answer` accepts an optional `by` (`owner|manager`), and a row without it means `owner`.
 - A manager records an act on the owner's behalf with `by: owner` and `via: manager`, and records its own act with `by: manager`.
 
 **Field names:**
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 54da5b4a8..87d7a3e44 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -624,9 +624,9 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | **Cursor** | Generated `.bkit/allowlist.json` read at runtime by `.cursor/hooks/bkit-guardrails.cjs` | Cursor has no project settings equivalent to Claude `permissions` / OpenCode `permission` for curl host globs. Parity is a hook (`beforeShellExecution`): refuse `curl`/`wget` once unless every URL host is on the allowlist. |
 | **OpenCode** | Read at runtime from `.bkit/allowlist.json` by `.opencode/plugin/bkit-guardrails.js`; `.opencode/opencode.json` holds `permission.webfetch: "allow"`; upgrade keeps a `permission.webfetch` map only when it holds a row that is not `"allow"`, a choice of yours. Substring `curl` / `wget` allows an earlier install wrote are reported by the `opencode-substring-fetch-grants` advisory for owner review, never removed | The plugin refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the allowlist and runs the identical retry. It compares each URL's parsed host, with `host` or `*.host` allowed for an allowlisted `host`, so a domain inside a query or user-info part never matches (no glob over the whole URL string). |
 
-**`.bkit/allowlist.json`:** core-owned. It is written on every install / upgrade whatever the host set, and removed by full uninstall. Do not hand-edit it, because install / upgrade rewrites it whole. Change `allowed-domains` instead. `bkit check` fails when it is missing or stale. It carries `domains`, `fingerprint` (the Claude list) and `widenedFingerprint` (the Cursor and Codex list), which each cloud setup compares against `BKIT_CLOUD_ALLOWLIST_FINGERPRINT`. The hook finds it from the payload's repo dirs (`workspace_roots`, `cwd`, Antigravity `workspacePaths`), then its own cwd, walking up to the `.git` root, because Antigravity runs plugin hooks from the plugin dir. When the file is missing, every host reads as unknown. The hook embeds no list, because a second copy drifts from the registry silently.
+**`.bkit/allowlist.json`:** core-owned. It is written on every install / upgrade whatever the host set, and removed by full uninstall. Do not hand-edit it, because install / upgrade rewrites it whole. Change `allowed-domains` instead. `bkit check` fails when it is missing or stale. It carries `domains` only. The hook finds it from the payload's repo dirs (`workspace_roots`, `cwd`, Antigravity `workspacePaths`), then its own cwd, walking up to the `.git` root, because Antigravity runs plugin hooks from the plugin dir. When the file is missing, every host reads as unknown. The hook embeds no list, because a second copy drifts from the registry silently.
 
-**Cloud egress (separate):** the derived registry, unioned with the same `allowed-domains`, feeds the paste instructions in `.claude/bkit-cloud.md` / `.codex/bkit-cloud.md` / `.cursor/bkit-cloud.md` for the dashboard network lists. Antigravity documents no such list. That is proxy egress, not local agent permission files. See `.agents/context.md` § Allowed domains and `.bkit/cloud.md`.
+**Cloud sessions:** the hosts' own network setting is open on every cloud (`.bkit/cloud.md` § Generated setup files), so this allowlist works the same in the cloud as locally, wherever the host runs bkit's hooks.
 
 ### MCP servers — one source, five hosts
 
@@ -815,13 +815,13 @@ bkit ships no default: the setting also hides each person's own connectors (mail
 | --- | --- | --- | --- | --- |
 | Where env config lives | Claude app (per-environment), not in repo | ChatGPT **Settings** > **Codex Cloud** > **Environments** (per-environment), not in repo | In repo (`.cursor/`), selected by one saved environment in the dashboard | Antigravity **Project Settings** > **Environment**, not in repo |
 | Custom base image | Not supported — setup script layers on top of Anthropic-managed Ubuntu 24.04 | Not used — install script layers on Codex's image | Supported — `.cursor/Dockerfile` | Not documented |
-| Cold-start cache | Saved machine, reused until the setup script or the allowed domains change, or for roughly two days | Published environment | The active Build | None: a fresh machine per conversation |
+| Cold-start cache | Saved machine, reused until the setup script or the network access changes, or for roughly two days | Published environment | The active Build | None: a fresh machine per conversation |
 | Per-snapshot install | `.claude/hooks/bkit-cloud-bootstrap.sh` (SessionStart, fires when `CLAUDE_CODE_REMOTE=true`) | Install script tail (`pnpm install`, `vale sync`, `gh auth login`) | `.cursor/environment.json` → `install`, in each Build | Setup script tail (`pnpm install`, `vale sync`, `gh auth login`) |
 | Build env | Setup script (paste-in via Claude app UI) | **Install script** (paste-in from `.codex/bkit-cloud.md`) | `.cursor/Dockerfile` (Cursor Cloud builds custom image) | Setup script (paste-in from `.agents/plugins/bkit/bkit-cloud.md`) |
 | Install / start | n/a (handled by bootstrap hook) | Install script | `.cursor/environment.json` → `install`, `start`, `terminals[]`, `env`, `ports` | Setup script |
 | Port forwarding | n/a | n/a | `.cursor/environment.json` → `terminals[].ports` | n/a |
 | Cloud-session detection | `CLAUDE_CODE_REMOTE=true` (env var) | None — bkit ships no Codex cloud hook | `.bkit/.runtime-cursor`, written by `.cursor/environment.json` → `install` in each Build | None — bkit ships no Antigravity cloud hook |
-| Default network | **Limited** with **Allow package managers**: package registries, GitHub and cloud SDKs | Package-manager domains + the domains you add (`*.` entries accepted), or unrestricted | Open, unless the account's **Network access** setting or a team policy limits it | No domain list documented |
+| Network access bkit's setup file chooses | **Full** | **Allow unrestricted internet access** on | **Allow all sites**, one setting for the whole account, which a team admin can lock | No domain setting documented |
 | Reusable across repos | Setup script yes (generic snapshot); environment no — one per repo (secrets / PAT scope are per-repo) | Install script yes; environment one per repo; **Personal vault** shares chosen secrets | No — Dockerfile per repo (copied from the bkit template and owned by the repo) | Setup script yes; project one per repo |
 | Secrets | Environment variables (everyone who uses the environment can read them; rotate PATs) | **Environment variables**; **HTTP secrets** = proxy-substituted, HTTP-only | **Runtime secret**s, each limited to the repos you choose | Environment variables; **Network secrets** = added to web requests only |
 | Tracker preflight + rules advisory | `.claude/hooks/bkit-preflight.sh` (SessionStart, non-blocking — one document carrying the rules-read advisory always, plus the guard's `additionalContext` HARD STOP when a tracker issue id is set) | None: Codex Cloud runs no agent hooks. Router: `bkit install --auto=codex --codex` adds the `codex` job in `bkit-cloud.yml` (`openai/codex-action`, `BKIT_OPENAI_API_KEY`) | None: Cloud Agents do not run `sessionStart` hooks (`.bkit/cloud.md` § Session guard per tracker) | `.agents/plugins/bkit/hooks/bkit-rules.cjs` advisory — unproven in remote conversations; no tracker guard |
diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index 4fd533a4b..a01788114 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -81,7 +81,7 @@ The adoption order of the tool templates is the `bkit tips` order; for the proje
 | Changed-files gate | `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` | `scripts/ci/bkit-gate-changed.mjs` | that file, adapted to your stack |
 | Local test sleep prevention | `.bkit/templates/scripts/ci/bkit-test-awake.mjs`, `bkit-test-awake.test.mjs` | `scripts/ci/` | both files |
 | Context-fetch blocks | `.bkit/templates/context/bkit-<provider>.md` | below `<!-- bkit:end -->` in `.agents/context.md` | the blocks you use |
-| Cloud SessionStart hook | `.bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh` | `.claude/hooks/bkit-cloud-bootstrap.sh` | that file; it compares `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` with `.bkit/allowlist.json` and warns on a mismatch, and `bkit check` raises `cloud-bootstrap-fingerprint-missing` for a copy that never reads the variable |
+| Cloud SessionStart hook | `.bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh` | `.claude/hooks/bkit-cloud-bootstrap.sh` | that file |
 
 Placeholders: the copies keep them raw, so replace each one in your copy:
 
@@ -469,7 +469,7 @@ Set `lint` to the value in § Gate tool scripts.
 
 ## direnv — `.envrc`
 
-It loads `.bkit/.env` on `cd`, so local sessions see `BKIT_GH_TOKEN` and the tracker keys. bkit reads your `.envrc` (its `dotenv*` and `unset` lines, never executed) to fill the env block of every generated `bkit-cloud.md` (`.bkit/cloud.md` § Generated setup files). Preflight's direnv advisories key on it. Reference: https://direnv.net/docs/installation.html.
+It loads `.bkit/.env` on `cd`, so local sessions see `BKIT_GH_TOKEN` and the tracker keys. bkit reads your `.envrc` (its `dotenv*` and `unset` lines, never executed) to fill the keys file beside every generated `bkit-cloud.md` (`.bkit/cloud.md` § Generated setup files). Preflight's direnv advisories key on it. Reference: https://direnv.net/docs/installation.html.
 
 ```bash
 brew install direnv     # then add the shell hook from the link
@@ -478,7 +478,7 @@ direnv allow
 
 - Adapt: add one `dotenv_if_exists <path>` line per extra env file.
 - The pre-push hook loads `.envrc` itself on push (§ Git hooks — Husky), so an agent's shell that never loaded it still pushes with it. Run `direnv allow .` once per folder, or the push blocks.
-- `unset` the keys that must stay out of the shell. They are dropped from the cloud env blocks too.
+- `unset` the keys that must stay out of the shell. They are left out of the cloud keys files too.
 
 ## Launchd GUI environment — tokens for Dock-launched apps
 
@@ -530,7 +530,7 @@ These are the editor defaults (`settings.json`: prettier format-on-save, extensi
 
 - `Dockerfile`: the `bkit toolchain` section installs what bkit's workflows use (git, jq, python3, pinned and sha256-checked gh and Vale, corepack-pinned pnpm). Node 24 is installed outside it from a sha256-checked nodejs.org tarball, and the final section switches to the non-root `ubuntu` user and links the pinned Node into `~/.local/bin`, ahead of Cursor's own Node. Adapt `FROM`, the Node version and any root-only repo extras above that `USER` line.
 - `environment.json` `install`: writes `.bkit/.runtime-cursor`, which marks the machine as a Cursor cloud session for `bkit runtime detect`, then runs `pnpm install --frozen-lockfile`, `vale sync` when `.vale.ini` exists, and `bkit context provision`.
-- Dashboard steps and secrets: `.cursor/bkit-cloud.md`.
+- Dashboard steps: `.cursor/bkit-cloud.md`. The secrets are in `.cursor/.env.bkit-cloud`.
 - Traps:
   - The corepack pnpm pin must match `packageManager`.
   - Keep the `bkit toolchain` section as shipped, so the template diff on upgrade stays readable.
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 0e74d345c..2a98e7550 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -312,8 +312,8 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `close-transport` | `{type, shape, sha, scanResult, at}` | Close Workflow's own audit-trail entry. `shape` = which close shape ran — `local` (design / plan squash built off `origin/dev` + direct `dev` push), `pr` (design / plan PR squash-merge after the `dev` push was refused), `push` (build / debug direct push to the feature branch); `sha` = the commit landed on `dev`; `scanResult` = `bkit prs scan-body`'s post-close outcome on the landed commit body (subject excluded), transport-agnostic. Not folded. Emitted by `bkit prs transport-row --kind=close`. |
 | `challenge-gate` | `{type, workflow, at, range, linesChanged, filesChanged, size, limit, agents, skipped}` | One build Step 11 size measurement (`bkit challenge gate`), written on every pass: `size` `small` (under `limit` = 300 lines and 10 files, `docs/plans/**` excluded) runs `@bkit-build-challenge-2` alone and sets `skipped`; `large` runs both. Not folded; the summary and the `outcome` row's `build.challenge.gate` read the latest. |
 | `session` | `{type, workflow, at, platform, session?}` | The host and chat running the run: `bkit workflows start` (resume too) writes it when the host or the chat differs from the run's last `session` row, so a resume in another host adds a row. `platform` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` / `unknown`, decided in this order: the one host chat-id variable a session-start hook record confirms (each host's hook writes its host name for its session id into the per-user `bkit-rules-advisory-<uid>` temp dir, which the engine reads through the hooks' own checks, so a dir that is a link, another user's or writable by others, and a record that is a link or a FIFO, count as no record); else the nearest host program among the parent processes, reading only that host's own variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`); else the one host whose variable is set; else `unknown`. `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`), absent when the host sets no chat id. The close reads subagent context and records `outcome.models` (host, model and effort of the main chat and each subagent prompt) from every chat named; the harvest matches chats to runs by it. Step minutes skip it. |
-| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
-| `owner-answer` | `{type, workflow, at, by?}` | The reply to an `owner-pause`, written before anything else. `by` is `owner` or `manager`; a row without it means `owner`. `bkit decisions record --by=manager` writes one with `by` `manager` when it answers an open debug pause. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
+| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. The wait ends at the next `owner-answer`, or the next `decision-answer` by `owner` or `manager` other than an automatic re-run, whichever comes first. Step minutes skip it. |
+| `owner-answer` | `{type, workflow, at, by?}` | The reply to an `owner-pause`, written before anything else. `by` is `owner` or `manager`; a row without it means `owner`. `bkit decisions record --by=manager` writes one with `by` `manager` when it answers an open debug pause. The harvest times each stop from pause to this row or to a `decision-answer` by `owner` or `manager` other than an automatic re-run, whichever comes first (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1` for deciding-step provenance, `2` adding canonical `UNPROVEN` titles) marks strict registration rules; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
 | `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, words?, evidence?, verified?, proofRef?, questionHash?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `verified: true`, `assumed: false` and `proofRef` (`proofId`) for a live-verified manager `workflow:build.test-proof-equivalent` closure, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. An answer to `Q1` of a plan review also carries `questionHash`, the hash of the question shown (`.bkit/jsonl.md` § Directed status rows). A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. When a manager approves a protected-file edit that carries out an earlier owner decision, the row also carries `words` (the owner's exact words) and `evidence` (the decision link or key): `bkit decisions apply --by=manager --words= --evidence=` writes them on a `Fix now` for a `Sensitive files` item, and `bkit decisions record --by=manager` writes a `debug.sensitive-file` row with `by` `manager`, `why` `managed-run` and `assumed` `false`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
diff --git a/.bkit/core/.cursor/hooks/bkit-preflight.sh b/.bkit/core/.cursor/hooks/bkit-preflight.sh
index ab6bee26c..2d11b85ab 100755
--- a/.bkit/core/.cursor/hooks/bkit-preflight.sh
+++ b/.bkit/core/.cursor/hooks/bkit-preflight.sh
@@ -93,28 +93,6 @@ if BKIT_REPO_ROOT=$(git rev-parse --show-toplevel 2>/dev/null) && [[ -d "$BKIT_R
     || echo "[bkit-runtime] could not write .bkit/.runtime-cursor — runtime will resolve as LOCAL" >&2
 fi
 
-# Allowlist fingerprint compare — compares BKIT_CLOUD_ALLOWLIST_FINGERPRINT with
-# `widenedFingerprint` in .bkit/allowlist.json. Warns on stderr and carries on;
-# never exits non-zero because .cursor/hooks.json runs this hook failClosed: true.
-BKIT_ALLOWLIST_FILE="${BKIT_REPO_ROOT:+$BKIT_REPO_ROOT/.bkit/allowlist.json}"
-if [[ -n "$BKIT_ALLOWLIST_FILE" && -f "$BKIT_ALLOWLIST_FILE" ]]; then
-  if ! command -v jq >/dev/null 2>&1; then
-    echo "[bkit-allowlist] jq is not on PATH — skipping allowlist fingerprint check" >&2
-  else
-    BKIT_EXPECTED_FP=$(jq -r '.widenedFingerprint // empty' "$BKIT_ALLOWLIST_FILE" 2>/dev/null || printf '')
-    if [[ "$BKIT_EXPECTED_FP" =~ ^[0-9a-f]{8}$ ]]; then
-      BKIT_FP_REFRESH="Refresh: run 'bkit upgrade', re-paste the list from .cursor/bkit-cloud.md § Network access into the Cursor dashboard, then set BKIT_CLOUD_ALLOWLIST_FINGERPRINT to the fingerprint printed there."
-      if [[ -z "${BKIT_CLOUD_ALLOWLIST_FINGERPRINT:-}" ]]; then
-        echo "[bkit-allowlist] WARNING: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is not set — set it to $BKIT_EXPECTED_FP from .cursor/bkit-cloud.md § Network access so stale dashboard lists are caught. $BKIT_FP_REFRESH" >&2
-      elif ! [[ "$BKIT_CLOUD_ALLOWLIST_FINGERPRINT" =~ ^[0-9a-f]{8}$ ]]; then
-        echo "[bkit-allowlist] WARNING: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is not an 8-hex fingerprint (value not shown); the dashboard list may be stale (repo expects $BKIT_EXPECTED_FP). $BKIT_FP_REFRESH" >&2
-      elif [[ "$BKIT_CLOUD_ALLOWLIST_FINGERPRINT" != "$BKIT_EXPECTED_FP" ]]; then
-        echo "[bkit-allowlist] WARNING: the dashboard network allowlist is stale: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is $BKIT_CLOUD_ALLOWLIST_FINGERPRINT, repo expects $BKIT_EXPECTED_FP. $BKIT_FP_REFRESH" >&2
-      fi
-    fi
-  fi
-fi
-
 # Brew dep preflight — N/A on Cursor Cloud.
 # Cursor Cloud runs in a containerised env where required CLIs (gh, jq, vale, pnpm, bun) are
 # pre-installed via .cursor/Dockerfile, so the laptop-side brew check makes no sense here.
diff --git a/.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts b/.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts
index 4ca24700a..8d027589d 100644
--- a/.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts
@@ -158,139 +158,11 @@ describe("Cursor sessionStart preflight.sh runtime behaviour", () => {
     expect(result.stderr).toContain("LINEAR_ISSUE_ID not set");
   });
 
-  const withAllowlist = (body: string): string => {
-    const cwd = fixtureRepo("none");
-    fs.mkdirSync(path.join(cwd, ".bkit"), { recursive: true });
-    fs.writeFileSync(path.join(cwd, ".bkit", "allowlist.json"), body);
-    return cwd;
-  };
-
-  const noJqPath = (): string => {
-    const bin = fs.mkdtempSync(path.join(GENERATED, "no-jq-"));
-    for (const tool of [
-      "bash",
-      "cat",
-      "grep",
-      "git",
-      "python3",
-      "env",
-      "dirname",
-      "sh",
-      "tr",
-      "sed",
-    ]) {
-      const found = spawnSync("which", [tool], { encoding: "utf-8" }).stdout.trim();
-      if (found) fs.symlinkSync(found, path.join(bin, tool));
-    }
-    return bin;
-  };
-
-  it("background agent with a matching BKIT_CLOUD_ALLOWLIST_FINGERPRINT prints no allowlist warning and exits 0", () => {
-    const cwd = withAllowlist(
-      JSON.stringify({
-        domains: ["github.com"],
-        fingerprint: "11111111",
-        widenedFingerprint: "abcd1234",
-      }),
-    );
-    const result = runPreflight(
-      CURSOR_HOOK,
-      { BKIT_CLOUD_ALLOWLIST_FINGERPRINT: "abcd1234" },
-      BACKGROUND,
-      { cwd },
-    );
+  it("a background agent with no tracker gets the advisory and no warning", () => {
+    const result = runPreflight(CURSOR_HOOK, {}, BACKGROUND, { cwd: fixtureRepo("none") });
     expect(result.status).toBe(0);
     expect(result.stderr).toBe("");
     expect(onlyDocument(result.stdout)).toContain(".agents/rules.md");
-
-    // IDE session skips the cloud branch altogether, even with a differing fingerprint.
-    const ide = runPreflight(
-      CURSOR_HOOK,
-      { BKIT_CLOUD_ALLOWLIST_FINGERPRINT: "deadbeef" },
-      '{"is_background_agent": false}',
-      { cwd },
-    );
-    expect(ide.status).toBe(0);
-    expect(ide.stderr).toBe("");
-  });
-
-  it("background agent with an unset or differing BKIT_CLOUD_ALLOWLIST_FINGERPRINT warns once naming .cursor/bkit-cloud.md and exits 0", () => {
-    const cwd = withAllowlist(
-      JSON.stringify({
-        domains: ["github.com"],
-        fingerprint: "11111111",
-        widenedFingerprint: "abcd1234",
-      }),
-    );
-
-    const unset = runPreflight(CURSOR_HOOK, {}, BACKGROUND, { cwd });
-    expect(unset.status).toBe(0);
-    expect(onlyDocument(unset.stdout)).toContain(".agents/rules.md");
-    expect(unset.stderr.trim().split("\n")).toHaveLength(1);
-    expect(unset.stderr).toContain(".cursor/bkit-cloud.md § Network access");
-    expect(unset.stderr).toContain("BKIT_CLOUD_ALLOWLIST_FINGERPRINT");
-    expect(unset.stderr).toContain("abcd1234");
-
-    const differing = runPreflight(
-      CURSOR_HOOK,
-      { BKIT_CLOUD_ALLOWLIST_FINGERPRINT: "deadbeef" },
-      BACKGROUND,
-      { cwd },
-    );
-    expect(differing.status).toBe(0);
-    expect(onlyDocument(differing.stdout)).toContain(".agents/rules.md");
-    expect(differing.stderr.trim().split("\n")).toHaveLength(1);
-    expect(differing.stderr).toContain(".cursor/bkit-cloud.md § Network access");
-    expect(differing.stderr).toContain("deadbeef");
-    expect(differing.stderr).toContain("abcd1234");
-
-    const malformed = runPreflight(
-      CURSOR_HOOK,
-      { BKIT_CLOUD_ALLOWLIST_FINGERPRINT: "not-hex-SECRET-value" },
-      BACKGROUND,
-      { cwd },
-    );
-    expect(malformed.status).toBe(0);
-    expect(onlyDocument(malformed.stdout)).toContain(".agents/rules.md");
-    expect(malformed.stderr.trim().split("\n")).toHaveLength(1);
-    expect(malformed.stderr).toContain(".cursor/bkit-cloud.md § Network access");
-    expect(malformed.stderr).toContain("abcd1234");
-    expect(malformed.stderr).not.toContain("not-hex-SECRET-value");
-  });
-
-  it("background agent with no widenedFingerprint or no jq skips the allowlist check and exits 0", () => {
-    const olderInstall = withAllowlist(
-      JSON.stringify({ domains: ["github.com"], fingerprint: "11111111" }),
-    );
-    const noField = runPreflight(CURSOR_HOOK, {}, BACKGROUND, { cwd: olderInstall });
-    expect(noField.status).toBe(0);
-    expect(noField.stderr).toBe("");
-
-    const badJson = withAllowlist("{ not valid json\n");
-    const invalid = runPreflight(CURSOR_HOOK, {}, BACKGROUND, { cwd: badJson });
-    expect(invalid.status).toBe(0);
-    expect(invalid.stderr).toBe("");
-
-    const missingFile = runPreflight(CURSOR_HOOK, {}, BACKGROUND, { cwd: fixtureRepo("none") });
-    expect(missingFile.status).toBe(0);
-    expect(missingFile.stderr).toBe("");
-
-    const withField = withAllowlist(
-      JSON.stringify({
-        domains: ["github.com"],
-        fingerprint: "11111111",
-        widenedFingerprint: "abcd1234",
-      }),
-    );
-    const withoutJq = runPreflight(CURSOR_HOOK, {}, BACKGROUND, {
-      cwd: withField,
-      path: noJqPath(),
-    });
-    expect(withoutJq.status).toBe(0);
-    expect(onlyDocument(withoutJq.stdout)).toContain(".agents/rules.md");
-    expect(withoutJq.stderr.trim().split("\n")).toHaveLength(1);
-    expect(withoutJq.stderr).toMatch(/jq/i);
-    expect(withoutJq.stderr).toMatch(/skip/i);
   });
 });
 
diff --git a/.bkit/core/engine/audits/repo/package-json.test.ts b/.bkit/core/engine/audits/repo/package-json.test.ts
index 2575b85ae..81b984fe0 100644
--- a/.bkit/core/engine/audits/repo/package-json.test.ts
+++ b/.bkit/core/engine/audits/repo/package-json.test.ts
@@ -6,6 +6,8 @@ import { spawnSync } from "node:child_process";
 import * as os from "node:os";
 import * as path from "node:path";
 import { afterEach, describe, expect, it } from "vitest";
+import { parse as parseYaml } from "yaml";
+import { compareSemver } from "../../shared/bkit-latest";
 
 const generationFixtures: string[] = [];
 afterEach(() => {
@@ -160,6 +162,21 @@ describe("package.json manifest invariants (BAR-138)", () => {
     expect(pkg.description).not.toContain("git dependency from a private GitHub repo");
   });
 
+  // Vitest workers crash with SIGSEGV on Node 24 releases below 24.22.0 (#1320).
+  it("the Node floor excludes the worker crash and pnpm enforces it", () => {
+    const nvmrc = fs.readFileSync(path.resolve(".nvmrc"), "utf-8").trim();
+    const workspace = parseYaml(fs.readFileSync(path.resolve("pnpm-workspace.yaml"), "utf-8")) as {
+      engineStrict?: boolean;
+    };
+    expect(pkg.engines?.node).toBe(">=24.22.0");
+    // compareSemver returns null for a major-only or non-version pin, which fails too.
+    const minimum = String(pkg.engines?.node).replace(/^>=/, "");
+    expect([0, 1], `.nvmrc ${nvmrc} against the ${minimum} floor`).toContain(
+      compareSemver(nvmrc, minimum),
+    );
+    expect(workspace.engineStrict).toBe(true);
+  });
+
   // Tarball exclusions live in `.bkit/core/engine/.npmignore`; the real-packer
   // check is release-workflow.integration.test.ts.
   it("files array carries no `!` negations (pnpm pack ignores them)", () => {
diff --git a/.bkit/core/engine/audits/templates/templates-content.test.ts b/.bkit/core/engine/audits/templates/templates-content.test.ts
index a462029b2..d3598cec8 100644
--- a/.bkit/core/engine/audits/templates/templates-content.test.ts
+++ b/.bkit/core/engine/audits/templates/templates-content.test.ts
@@ -643,6 +643,52 @@ describe("cursor cloud agent Dockerfile template (.bkit/templates/.cursor/Docker
   });
 });
 
+describe("cursor cloud agent environment (.bkit/templates/.cursor/environment.json)", () => {
+  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cursor-env-"));
+  afterAll(() => fs.rmSync(scratch, { recursive: true, force: true }));
+
+  it("the Cursor install command runs pnpm on the pinned Node when another Node comes first on PATH", () => {
+    const template = fs.readFileSync(".bkit/templates/.cursor/environment.json", "utf-8");
+    expect(fs.readFileSync(".cursor/environment.json", "utf-8")).toBe(template);
+    const { install } = JSON.parse(template) as { install: string };
+    // Without this text the command cannot be pointed at the stand-in folder below.
+    expect(install, "the install command puts no /usr/local/bin on PATH").toContain(
+      "/usr/local/bin",
+    );
+
+    const pinned = path.join(scratch, "pinned");
+    const cursorOwn = path.join(scratch, "cursor-own");
+    const started = path.join(scratch, "started.log");
+    for (const [dir, label] of [
+      [pinned, "pinned"],
+      [cursorOwn, "cursor-own"],
+    ] as const) {
+      fs.mkdirSync(dir);
+      // $1 is the pnpm script this Node was started on; the rest are pnpm's arguments.
+      fs.writeFileSync(
+        path.join(dir, "node"),
+        `#!/bin/sh\nshift\necho "${label} $*" >> "${started}"\n`,
+        { mode: 0o755 },
+      );
+    }
+    // Like the real pnpm, the stand-in runs on whichever `node` comes first on PATH.
+    fs.writeFileSync(path.join(pinned, "pnpm"), "#!/usr/bin/env node\n", { mode: 0o755 });
+    fs.mkdirSync(path.join(scratch, ".bkit"));
+
+    const run = spawnSync("bash", ["-c", install.replaceAll("/usr/local/bin", pinned)], {
+      cwd: scratch,
+      env: { HOME: scratch, PATH: `${cursorOwn}:${pinned}:/usr/bin:/bin` },
+      encoding: "utf-8",
+    });
+
+    expect(run.status, run.stderr).toBe(0);
+    expect(fs.readFileSync(started, "utf-8").trim().split("\n")).toEqual([
+      "pinned install --frozen-lockfile",
+      "pinned exec bkit context provision",
+    ]);
+  });
+});
+
 /** A step's `run:` body, empty for a `uses:` step. */
 const stepRun = (step: { run?: string }): string => step.run ?? "";
 
diff --git a/.bkit/core/engine/checks/after/auth.test.ts b/.bkit/core/engine/checks/after/auth.test.ts
index d4e6bb9c2..199bc89d0 100644
--- a/.bkit/core/engine/checks/after/auth.test.ts
+++ b/.bkit/core/engine/checks/after/auth.test.ts
@@ -477,21 +477,27 @@ describe("buildCloudDashboardsAdvisory", () => {
     expect(result!.action).not.toContain("Claude Code (web)");
     expect(result!.action).not.toContain("Codex Cloud");
     expect(result!.action).not.toContain("Antigravity");
+    expect(result!.action).not.toMatch(/browser|bkit-cloud\.md/);
   });
 
   it.each([
-    [".claude", "Claude Code (web)", ".claude/bkit-cloud.md"],
-    [".cursor", "Cursor Cloud Agents", ".cursor/bkit-cloud.md"],
-    [".codex", "Codex Cloud", ".codex/bkit-cloud.md"],
-    [".agents/plugins/bkit", "Antigravity Remote Agents", ".agents/plugins/bkit/bkit-cloud.md"],
-  ])("%s/ alone: names that host's dashboard and its generated paste doc", (dir, host, doc) => {
+    [".claude", "Claude Code (web)"],
+    [".cursor", "Cursor Cloud Agents"],
+    [".codex", "Codex Cloud"],
+    [".agents/plugins/bkit", "Antigravity Remote Agents"],
+  ])("%s/ alone: offers the agent route, then that host's dashboard and files", (dir, host) => {
     fs.mkdirSync(path.join(tmpDir, dir), { recursive: true });
     const result = buildCloudDashboardsAdvisory(tmpDir);
     expect(result).not.toBeNull();
     expect(result!.action).toContain(host);
     const line = result!.action.split("\n").find((l) => l.includes(host))!;
-    expect(line).toContain(doc);
-    expect(line).toContain("**Needed** block");
+    expect(line).toContain(`\`${dir}/bkit-cloud.md\``);
+    expect(line).toMatch(/under `# Needed`/);
+    expect(line).toContain(`\`${dir}/.env.bkit-cloud\``);
+    const route = result!.action.indexOf("control a browser");
+    expect(route).toBeGreaterThan(-1);
+    expect(route).toBeLessThan(result!.action.indexOf(host));
+    expect(result!.action).toMatch(/paste the keys yourself/);
     expect(result!.action).not.toContain("gh secret set");
   });
 
diff --git a/.bkit/core/engine/checks/after/auth.ts b/.bkit/core/engine/checks/after/auth.ts
index 470e005b3..e7f239d99 100644
--- a/.bkit/core/engine/checks/after/auth.ts
+++ b/.bkit/core/engine/checks/after/auth.ts
@@ -106,10 +106,10 @@ export function detectGhSecret(secretName: string): TokenPresence {
 /**
  * Build the consolidated cloud-secrets checklist advisory. Fires when the consumer's
  * repo has bkit-cloud.yml installed OR a `.claude/`, `.cursor/`, `.codex/` or Antigravity
- * plugin install present — each indicates cloud-side agent use. Lists one location per trigger present:
- * GitHub Actions for the router, plus each installed host's cloud dashboard with its
- * generated paste doc. Never depends on the issue tracker: every host's env block is the
- * same tracker-independent set (install/cloud-env.ts).
+ * plugin install present — each indicates cloud-side agent use. Lists one location per trigger
+ * present: GitHub Actions for the router, plus each installed host's cloud dashboard with its
+ * generated guide and keys file. With a host present, the agent route comes first. Never
+ * depends on the issue tracker: every host gets the same keys (install/cloud-env.ts).
  *
  * Returns null when none of the trigger paths exist.
  */
@@ -118,19 +118,19 @@ export function buildCloudDashboardsAdvisory(cwd: string): PreflightFinding | nu
   const hosts: Array<[string, string]> = [
     [
       ".cursor",
-      "**Cursor Cloud Agents**: open `https://cursor.com/dashboard/cloud-agents` → **Secrets** → **New secret**. Add each line of the **Needed** block in `.cursor/bkit-cloud.md` (gitignored) as a **Runtime secret**, which programs read as an env var and the agent's transcript hides. The tools come from `.cursor/Dockerfile` and `.cursor/environment.json` in the repo; secrets come from this dashboard only.",
+      "**Cursor Cloud Agents**: open `https://cursor.com/dashboard/cloud-agents` → **Secrets** → **New secret**. Add each line under `# Needed` in `.cursor/.env.bkit-cloud` as a **Runtime secret**, which programs read as an env var and the agent's transcript hides. The network setting is in `.cursor/bkit-cloud.md`. The tools come from `.cursor/Dockerfile` and `.cursor/environment.json` in the repo; secrets come from this dashboard only.",
     ],
     [
       ".claude",
-      "**Claude Code (web)**: open `https://claude.ai/code` → environment selector → your environment → **Environment variables**. Paste the **Needed** block from `.claude/bkit-cloud.md` (gitignored), which also carries the setup script and network list. Claude reads all three from the environment, NOT from the repo, so changes here do not require a commit.",
+      "**Claude Code (web)**: open `https://claude.ai/code` → environment selector → your environment → **Environment variables**. Paste the lines under `# Needed` in `.claude/.env.bkit-cloud`. The setup script and the network access to choose are in `.claude/bkit-cloud.md`. Claude reads all three from the environment, NOT from the repo, so changes here do not require a commit.",
     ],
     [
       ".codex",
-      "**Codex Cloud**: open ChatGPT → **Settings > Codex Cloud > Environments** → your environment → **Environment variables**. Paste the **Needed** block from `.codex/bkit-cloud.md` (gitignored), which also carries the install script and allowed domains.",
+      "**Codex Cloud**: open ChatGPT → **Settings > Codex Cloud > Environments** → your environment → **Environment variables**. Paste the lines under `# Needed` in `.codex/.env.bkit-cloud`. The install script, the `NODE_USE_ENV_PROXY` variable and the network access to choose are in `.codex/bkit-cloud.md`.",
     ],
     [
       ".agents/plugins/bkit",
-      "**Antigravity Remote Agents**: open `https://antigravity.google.com` → your project → **Project Settings > Environment** → **+ Add variable**. Paste the **Needed** block from `.agents/plugins/bkit/bkit-cloud.md` (gitignored), which also carries the setup script.",
+      "**Antigravity Remote Agents**: open `https://antigravity.google.com` → your project → **Project Settings > Environment** → **+ Add variable**. Paste the lines under `# Needed` in `.agents/plugins/bkit/.env.bkit-cloud`. The setup script is in `.agents/plugins/bkit/bkit-cloud.md`.",
     ],
   ];
   const present = hosts.filter(([dir]) => fs.existsSync(path.join(cwd, dir)));
@@ -164,6 +164,9 @@ export function buildCloudDashboardsAdvisory(cwd: string): PreflightFinding | nu
     detect:
       "The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.",
     action:
+      (present.length === 0
+        ? ""
+        : "An agent on this machine that can control a browser where you are signed in can do the dashboard setup. Ask it to follow the `bkit-cloud.md` named below for your host, never to open the `.env.bkit-cloud` beside it, and to stop where the keys go: paste the keys yourself. Both files are gitignored.\n\n") +
       "Set each secret in the required locations:\n\n" +
       sections.map((s, i) => `${i + 1}. ${s}\n\n`).join("") +
       "**Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.\n\n" +
diff --git a/.bkit/core/engine/checks/before/files.test.ts b/.bkit/core/engine/checks/before/files.test.ts
index 5d3ee1d3e..9e5c83209 100644
--- a/.bkit/core/engine/checks/before/files.test.ts
+++ b/.bkit/core/engine/checks/before/files.test.ts
@@ -15,7 +15,6 @@ import {
   detectGitignoreBlockDuplicates,
   detectPlaywrightReporterHostile,
   detectOpencodeSubstringFetchGrants,
-  detectCloudBootstrapFingerprintMissing,
   redactUrlParts,
   MARKERED_TEXT_DRIFT_PATHS,
   JSON_DRIFT_PATHS,
@@ -432,45 +431,6 @@ describe("detectOpencodeSubstringFetchGrants", () => {
   });
 });
 
-describe("detectCloudBootstrapFingerprintMissing", () => {
-  const BOOTSTRAP_REL = path.join(".claude", "hooks", "bkit-cloud-bootstrap.sh");
-
-  function writeBootstrap(body: string): void {
-    const abs = path.join(tmpDir, BOOTSTRAP_REL);
-    fs.mkdirSync(path.dirname(abs), { recursive: true });
-    fs.writeFileSync(abs, body, "utf-8");
-  }
-
-  it("reports an adopted bootstrap that never reads BKIT_CLOUD_ALLOWLIST_FINGERPRINT", () => {
-    // A bootstrap copied from the pre-fingerprint template: the trust check, no compare.
-    writeBootstrap(
-      "#!/usr/bin/env bash\nset -euo pipefail\ncat >/dev/null\n" +
-        'if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then exit 0; fi\n' +
-        "pnpm install --frozen-lockfile\n",
-    );
-    const f = detectCloudBootstrapFingerprintMissing(tmpDir);
-    expect(f).not.toBeNull();
-    expect(f?.id).toBe("cloud-bootstrap-fingerprint-missing");
-    expect(f?.detect).toContain(BOOTSTRAP_REL);
-    expect(f?.detect).toContain("BKIT_CLOUD_ALLOWLIST_FINGERPRINT");
-    expect(f?.action).toContain(".bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh");
-  });
-
-  it("accepts a customised bootstrap that reads the variable", () => {
-    // Rewritten, not byte-equal to the template, but it compares the variable itself.
-    writeBootstrap(
-      "#!/usr/bin/env bash\nmy_custom_setup() { :; }\n" +
-        'if [ "${BKIT_CLOUD_ALLOWLIST_FINGERPRINT:-}" = "$(my_stamp)" ]; then echo same; fi\n',
-    );
-    expect(detectCloudBootstrapFingerprintMissing(tmpDir)).toBeNull();
-  });
-
-  it("stays silent when no bootstrap is adopted", () => {
-    expect(fs.existsSync(path.join(tmpDir, BOOTSTRAP_REL))).toBe(false);
-    expect(detectCloudBootstrapFingerprintMissing(tmpDir)).toBeNull();
-  });
-});
-
 // ---------------------------------------------------------------------------
 // process.env snapshot and restore around each test
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/checks/before/files.ts b/.bkit/core/engine/checks/before/files.ts
index 8fb3c8b8e..58bffd541 100644
--- a/.bkit/core/engine/checks/before/files.ts
+++ b/.bkit/core/engine/checks/before/files.ts
@@ -146,27 +146,6 @@ export function detectOpencodeSubstringFetchGrants(cwd: string): PreflightFindin
   };
 }
 
-const CLOUD_BOOTSTRAP_REL = ".claude/hooks/bkit-cloud-bootstrap.sh";
-const CLOUD_BOOTSTRAP_TEMPLATE_REL = ".bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh";
-
-/**
- * Advisory: an adopted `.claude/hooks/bkit-cloud-bootstrap.sh` never reads
- * `BKIT_CLOUD_ALLOWLIST_FINGERPRINT`, so a stale cloud network allowlist goes unwarned.
- * Matches the variable name, never byte identity, so a customised bootstrap that compares
- * the variable its own way is accepted. Silent when no bootstrap is adopted. Reads only.
- */
-export function detectCloudBootstrapFingerprintMissing(cwd: string): PreflightFinding | null {
-  const abs = path.join(cwd, CLOUD_BOOTSTRAP_REL);
-  if (!fs.existsSync(abs)) return null;
-  if (fs.readFileSync(abs, "utf-8").includes("BKIT_CLOUD_ALLOWLIST_FINGERPRINT")) return null;
-  return {
-    id: "cloud-bootstrap-fingerprint-missing",
-    severity: "advisory",
-    detect: `${CLOUD_BOOTSTRAP_REL} never reads \`BKIT_CLOUD_ALLOWLIST_FINGERPRINT\`, so a cloud session cannot warn when the network allowlist pasted into the cloud dashboard is stale.`,
-    action: `Copy the fingerprint block (the \`EXPECTED_FP\` section after the workspace-trust check) from ${CLOUD_BOOTSTRAP_TEMPLATE_REL} into ${CLOUD_BOOTSTRAP_REL}, or compare \`BKIT_CLOUD_ALLOWLIST_FINGERPRINT\` with the \`fingerprint\` in \`.bkit/allowlist.json\` your own way. Then set the variable in the cloud environment to the fingerprint printed in \`.claude/bkit-cloud.md\` § Network access.`,
-  };
-}
-
 const CLAUDE_SETTINGS_REL = path.join(".claude", "settings.json");
 
 /**
diff --git a/.bkit/core/engine/checks/before/index.ts b/.bkit/core/engine/checks/before/index.ts
index 0fd00c98a..667ced50e 100644
--- a/.bkit/core/engine/checks/before/index.ts
+++ b/.bkit/core/engine/checks/before/index.ts
@@ -37,7 +37,6 @@ import {
   detectGitignoreBlockDuplicates,
   detectPlaywrightReporterHostile,
   detectOpencodeSubstringFetchGrants,
-  detectCloudBootstrapFingerprintMissing,
   detectCursorHooksUnknownEvent,
   detectTier2JsonDrift,
   detectTier2TextDrift,
@@ -174,9 +173,6 @@ export function runPreflight(
   const opencodeSubstringGrants = detectOpencodeSubstringFetchGrants(cwd);
   if (opencodeSubstringGrants) advisories.push(opencodeSubstringGrants);
 
-  const cloudBootstrapFingerprint = detectCloudBootstrapFingerprintMissing(cwd);
-  if (cloudBootstrapFingerprint) advisories.push(cloudBootstrapFingerprint);
-
   const contextFetch = detectContextFetchMissing(cwd);
   if (contextFetch) advisories.push(contextFetch);
 
diff --git a/.bkit/core/engine/checks/tips/catalogue.test.ts b/.bkit/core/engine/checks/tips/catalogue.test.ts
index 8f4d2b629..b8d0e5435 100644
--- a/.bkit/core/engine/checks/tips/catalogue.test.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.test.ts
@@ -408,6 +408,28 @@ describe("SETUP_TIPS — detection", () => {
     }
   });
 
+  it.each(["claude", "codex", "cursor"])(
+    "cloud tip for %s offers to do the dashboard settings in the browser, from the host's guide",
+    (agent) => {
+      pkg({ cloud: { agent } });
+      const { ask } = collectTips(cwd).tips.find((x) => x.id === "cloud")!;
+      expect(ask).toContain(`.${agent}/bkit-cloud.md`);
+      expect(ask).toMatch(/offer to do the remaining dashboard settings in the browser/);
+      expect(ask).toMatch(/leaving sign-in and the keys to me/);
+      expect(ask).toMatch(/cannot control a browser, tell me which are left/);
+      expect(tip("cloud").ask).toMatch(
+        /offer to do the remaining dashboard settings in the browser/,
+      );
+    },
+  );
+
+  it("cloud tip for opencode names no bkit-cloud.md, which that host does not have", () => {
+    pkg({ cloud: { agent: "opencode" } });
+    const { ask } = collectTips(cwd).tips.find((x) => x.id === "cloud")!;
+    expect(ask).not.toContain("bkit-cloud.md");
+    expect(ask).toMatch(/tell me which dashboard settings are left/);
+  });
+
   it("cloud tip for codex names --codex and BKIT_OPENAI_API_KEY", () => {
     pkg({ cloud: { agent: "codex" } });
     const t = collectTips(cwd).tips.find((x) => x.id === "cloud")!;
diff --git a/.bkit/core/engine/checks/tips/catalogue.ts b/.bkit/core/engine/checks/tips/catalogue.ts
index 397947c0a..1e67e088a 100644
--- a/.bkit/core/engine/checks/tips/catalogue.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.ts
@@ -335,26 +335,27 @@ function mcpScopeTipText(cwd: string): { ask: string; steps: string } {
 function cloudTipText(agent: string): { ask: string; steps: string } {
   const copy =
     "copy .bkit/templates/.github/workflows/bkit-cloud.yml to .github/workflows/bkit-cloud.yml";
-  const tail = "then tell me which dashboard settings are left.";
+  const tailFor = (host: string): string =>
+    `then offer to do the remaining dashboard settings in the browser by following .${host}/bkit-cloud.md, leaving sign-in and the keys to me. If you cannot control a browser, tell me which are left.`;
   switch (agent) {
     case "claude":
       return {
-        ask: `Check my cloud-agent setup against .bkit/cloud.md: install the Claude GitHub App on the repo, ${copy} and .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh to .claude/hooks/, run \`gh secret set BKIT_ANTHROPIC_API_KEY\` (or, keyless, \`gh variable set\` ANTHROPIC_FEDERATION_RULE_ID and ANTHROPIC_ORGANIZATION_ID from a Claude Console federation rule), ${tail}`,
+        ask: `Check my cloud-agent setup against .bkit/cloud.md: install the Claude GitHub App on the repo, ${copy} and .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh to .claude/hooks/, run \`gh secret set BKIT_ANTHROPIC_API_KEY\` (or, keyless, \`gh variable set\` ANTHROPIC_FEDERATION_RULE_ID and ANTHROPIC_ORGANIZATION_ID from a Claude Console federation rule), ${tailFor("claude")}`,
         steps: CLOUD_STEPS,
       };
     case "codex":
       return {
-        ask: `Check my cloud-agent setup against .bkit/cloud.md: confirm bkit was installed with --codex, ${copy}, run \`gh secret set BKIT_OPENAI_API_KEY\`, ${tail}`,
+        ask: `Check my cloud-agent setup against .bkit/cloud.md: confirm bkit was installed with --codex, ${copy}, run \`gh secret set BKIT_OPENAI_API_KEY\`, ${tailFor("codex")}`,
         steps: CLOUD_STEPS,
       };
     case "opencode":
       return {
-        ask: `Check my cloud-agent setup against .bkit/cloud.md: ${copy}, set the opencode provider's BKIT_ API key as a repo secret (the name is in .bkit/cloud.md), ${tail}`,
+        ask: `Check my cloud-agent setup against .bkit/cloud.md: ${copy}, set the opencode provider's BKIT_ API key as a repo secret (the name is in .bkit/cloud.md), then tell me which dashboard settings are left.`,
         steps: CLOUD_STEPS,
       };
     default:
       return {
-        ask: `Check my cloud-agent setup against .bkit/cloud.md: copy .bkit/templates/.cursor/environment.json and .bkit/templates/.cursor/Dockerfile to .cursor/, ${tail}`,
+        ask: `Check my cloud-agent setup against .bkit/cloud.md: copy .bkit/templates/.cursor/environment.json and .bkit/templates/.cursor/Dockerfile to .cursor/, ${tailFor("cursor")}`,
         steps: CLOUD_STEPS,
       };
   }
@@ -532,7 +533,7 @@ export const SETUP_TIPS: readonly SetupTip[] = [
     title: "Finish cloud setup",
     line: "You've turned on cloud agents, but setup isn't finished, so cloud runs will stop partway. Finish the remaining steps.",
     why: "With cloud agents, bkit runs on its own: a change that passes its checks gets shipped and one that fails gets investigated, with nobody at the keyboard. That only works once every piece is in place.",
-    ask: "Check my cloud-agent setup against .bkit/cloud.md: copy .bkit/templates/.github/workflows/bkit-cloud.yml to .github/workflows/bkit-cloud.yml, set the agent's credential as a repo secret under its BKIT_ name, then tell me which dashboard settings are left.",
+    ask: "Check my cloud-agent setup against .bkit/cloud.md: copy .bkit/templates/.github/workflows/bkit-cloud.yml to .github/workflows/bkit-cloud.yml, set the agent's credential as a repo secret under its BKIT_ name, then offer to do the remaining dashboard settings in the browser by following the host's bkit-cloud.md where it has one, leaving sign-in and the keys to me. If you cannot control a browser, tell me which are left.",
     steps: "`.bkit/cloud.md`; `.bkit/templates.md` § Cloud-agent workflow and § Cursor.",
     resolve: (cwd) => cloudTipText(readBkitConfig(cwd).cloudAgents),
     fires: (cwd) => {
diff --git a/.bkit/core/engine/commands/install/check.integration.test.ts b/.bkit/core/engine/commands/install/check.integration.test.ts
index 069d1c37d..1d464e6f9 100644
--- a/.bkit/core/engine/commands/install/check.integration.test.ts
+++ b/.bkit/core/engine/commands/install/check.integration.test.ts
@@ -921,24 +921,6 @@ describe("Scenario: bkit check stale-marker gate is branch-scoped (#256)", () =>
   });
 });
 
-describe("cloud bootstrap fingerprint compare — adoption signal", () => {
-  it("bkit check reports a stale adopted cloud bootstrap with the template block to copy", () => {
-    // A bootstrap adopted before the fingerprint compare existed: it never reads the variable.
-    const hook = path.join(tmpDir, ".claude", "hooks", "bkit-cloud-bootstrap.sh");
-    fs.mkdirSync(path.dirname(hook), { recursive: true });
-    fs.writeFileSync(
-      hook,
-      "#!/usr/bin/env bash\nset -euo pipefail\ncat >/dev/null\nexit 0\n",
-      "utf-8",
-    );
-    const r = runBkit(["check"]);
-    const out = combinedOutput(r);
-    expect(out, out).toContain("cloud-bootstrap-fingerprint-missing");
-    expect(out).toContain(".claude/hooks/bkit-cloud-bootstrap.sh");
-    expect(out).toContain(".bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh");
-  });
-});
-
 describe("bkit.providers.autoCompactWindow — check drift summary and upgrade sync", () => {
   const listBkitMd = (dir: string) =>
     fs.readdirSync(dir).filter((f) => f.startsWith("bkit-") && f.endsWith(".md"));
diff --git a/.bkit/core/engine/commands/install/doctor.integration.test.ts b/.bkit/core/engine/commands/install/doctor.integration.test.ts
index 838299393..bb3fa7797 100644
--- a/.bkit/core/engine/commands/install/doctor.integration.test.ts
+++ b/.bkit/core/engine/commands/install/doctor.integration.test.ts
@@ -148,29 +148,6 @@ describe("bkit doctor — integration", () => {
     expect(combinedOutput).toContain("bkit-version-pin-stale");
   });
 
-  it("bkit doctor lists a stale adopted cloud bootstrap", () => {
-    seedMinimalConsumer(tmpDir);
-    const hook = path.join(tmpDir, ".claude", "hooks", "bkit-cloud-bootstrap.sh");
-    fs.mkdirSync(path.dirname(hook), { recursive: true });
-    fs.writeFileSync(
-      hook,
-      "#!/usr/bin/env bash\nset -euo pipefail\ncat >/dev/null\nexit 0\n",
-      "utf-8",
-    );
-
-    const result = spawnSync(requireTsx(), [bkitInstallPath, "doctor"], {
-      cwd: tmpDir,
-      encoding: "utf-8",
-      timeout: 30_000,
-      env: { ...process.env },
-    });
-
-    expect(result.status, `doctor crashed:\n${result.stdout}\n${result.stderr}`).toBe(0);
-    const out = result.stdout + result.stderr;
-    expect(out, out).toContain("cloud-bootstrap-fingerprint-missing");
-    expect(out).toContain(".bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh");
-  });
-
   it("writes only the .bkit/advisories.md artifact (no other side effects)", () => {
     seedMinimalConsumer(tmpDir);
 
diff --git a/.bkit/core/engine/commands/install/uninstall.test.ts b/.bkit/core/engine/commands/install/uninstall.test.ts
index 3c83f9ab0..a63c3253f 100644
--- a/.bkit/core/engine/commands/install/uninstall.test.ts
+++ b/.bkit/core/engine/commands/install/uninstall.test.ts
@@ -1278,7 +1278,7 @@ describe("stripTier2JsonScope", () => {
 });
 
 // ---------------------------------------------------------------------------
-// runUninstall — generated .claude/bkit-cloud.md cleanup (untracked secret-bearing file)
+// runUninstall — generated cloud guide and keys file cleanup (both untracked)
 // ---------------------------------------------------------------------------
 
 describe("runUninstall — .claude/settings.json leaves no grants behind", () => {
@@ -1338,10 +1338,14 @@ describe("runUninstall — .claude/settings.json leaves no grants behind", () =>
 
 describe.each([
   ["claude", ".claude/bkit-cloud.md"],
+  ["claude", ".claude/.env.bkit-cloud"],
   ["cursor", ".cursor/bkit-cloud.md"],
+  ["cursor", ".cursor/.env.bkit-cloud"],
   ["codex", ".codex/bkit-cloud.md"],
+  ["codex", ".codex/.env.bkit-cloud"],
   ["antigravity", ".agents/plugins/bkit/bkit-cloud.md"],
-] as const)("runUninstall — %s: generated cloud setup doc", (host, doc) => {
+  ["antigravity", ".agents/plugins/bkit/.env.bkit-cloud"],
+] as const)("runUninstall — %s: generated cloud file %s", (host, doc) => {
   it(`deletes ${doc} when the ${host} host is uninstalled`, async () => {
     writeFile(doc, "# generated cloud doc\nBKIT_GH_TOKEN=secret\n");
     const result = await runUninstall([host], makeCtx());
@@ -1360,6 +1364,12 @@ describe.each([
     writeFile(doc, "BKIT_GH_TOKEN=secret\n");
     await runUninstall(["core"], makeCtx());
     expect(fileExists(doc)).toBe(true);
+    const others = (["claude", "cursor", "codex", "antigravity"] as const).filter(
+      (h) => h !== host,
+    );
+    const result = await runUninstall([...others], makeCtx());
+    expect(fileExists(doc)).toBe(true);
+    expect(result.deleted).not.toContain(path.normalize(doc));
   });
 });
 
diff --git a/.bkit/core/engine/commands/install/uninstall.ts b/.bkit/core/engine/commands/install/uninstall.ts
index 805229304..f3be3cbb3 100644
--- a/.bkit/core/engine/commands/install/uninstall.ts
+++ b/.bkit/core/engine/commands/install/uninstall.ts
@@ -73,12 +73,7 @@ import {
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { SEEDED_BKIT_DEFAULTS } from "../../install/modules/core.js";
-import {
-  ANTIGRAVITY_CLOUD_RELPATH,
-  CLAUDE_CLOUD_RELPATH,
-  CODEX_CLOUD_RELPATH,
-  CURSOR_CLOUD_RELPATH,
-} from "../../install/cloud-env.js";
+import { CLOUD_GUIDE_RELPATHS, cloudKeysRelpath } from "../../install/cloud-env.js";
 import type { ModuleFlag, UninstallFlags } from "../../cli.js";
 import { LOG_PREFIX, setLogPrefix } from "../../shared/log-prefix.js";
 import { isOpencodeSubstringFetchKey, redactUrlParts } from "../../checks/before/files.js";
@@ -987,16 +982,14 @@ export async function runUninstall(
     }
   }
 
-  // Remove each uninstalled host's generated `bkit-cloud.md` (untracked,
-  // gitignored — holds resolved secrets). Not in the manifest, so the table-driven pass
-  // never sees them; delete explicitly so a live-secrets file is never left behind.
-  // Pushed to result.deleted so a dry-run reports them too.
-  const cloudDocs: ReadonlyArray<readonly [ModuleFlag, string]> = [
-    ["claude", CLAUDE_CLOUD_RELPATH],
-    ["cursor", CURSOR_CLOUD_RELPATH],
-    ["codex", CODEX_CLOUD_RELPATH],
-    ["antigravity", ANTIGRAVITY_CLOUD_RELPATH],
-  ];
+  // Remove each uninstalled host's generated guide and keys file (untracked, gitignored).
+  // Not in the manifest, so the table-driven pass never sees them; delete explicitly so a
+  // live-secrets file is never left behind. Pushed to result.deleted so a dry-run reports
+  // them too.
+  const cloudDocs = (["claude", "cursor", "codex", "antigravity"] as const).flatMap((host) => [
+    [host, CLOUD_GUIDE_RELPATHS[host]] as const,
+    [host, cloudKeysRelpath(host)] as const,
+  ]);
   for (const [host, relPath] of cloudDocs) {
     if (!moduleList.includes(host)) continue;
     const cloudAbs = path.join(ctx.cwd, relPath);
@@ -1004,7 +997,7 @@ export async function runUninstall(
     result.deleted.push(relPath);
     if (!ctx.dryRun) {
       fs.rmSync(cloudAbs, { force: true });
-      console.log(`${ctx.logPrefix} delete: ${relPath} (generated cloud setup doc)`);
+      console.log(`${ctx.logPrefix} delete: ${relPath} (generated cloud setup file)`);
     }
   }
 
diff --git a/.bkit/core/engine/commands/install/upgrade.integration.test.ts b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
index 4cb8f5d7f..98203c7b9 100644
--- a/.bkit/core/engine/commands/install/upgrade.integration.test.ts
+++ b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
@@ -844,6 +844,58 @@ describe("generated cloud setup docs through install, upgrade, check and uninsta
     },
   );
 
+  it("git ignores every keys file after install, and after an upgrade that adds the lines", () => {
+    const { GIT_DIR: _dir, GIT_WORK_TREE: _tree, GIT_INDEX_FILE: _index, ...env } = process.env;
+    const git = (...args: string[]) => spawnSync("git", args, { cwd: tmpDir, env });
+    expect(git("init", "-q").status).toBe(0);
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
+      "utf-8",
+    );
+    fs.writeFileSync(path.join(tmpDir, ".envrc"), "dotenv_if_exists .bkit/.env\n");
+    fs.mkdirSync(path.join(tmpDir, ".bkit"));
+    fs.writeFileSync(path.join(tmpDir, ".bkit/.env"), "BKIT_GH_TOKEN=known-secret\n");
+    // The repo's own rules ignore no env file, so only bkit's block can.
+    const ignoreFile = path.join(tmpDir, ".gitignore");
+    fs.writeFileSync(ignoreFile, "node_modules/\n");
+    const dirs = [".claude", ".cursor", ".codex", ".agents/plugins/bkit"];
+    const keysFiles = dirs.map((dir) => `${dir}/.env.bkit-cloud`);
+    const expectWritten = () => {
+      for (const [i, rel] of keysFiles.entries()) {
+        const abs = path.join(tmpDir, rel);
+        expect(fs.readFileSync(abs, "utf-8"), rel).toContain("BKIT_GH_TOKEN=known-secret");
+        expect(fs.statSync(abs).mode & 0o777, rel).toBe(0o600);
+        expect(git("check-ignore", "-q", rel).status, rel).toBe(0);
+        const guide = fs.readFileSync(path.join(tmpDir, dirs[i]!, "bkit-cloud.md"), "utf-8");
+        expect(guide, rel).not.toContain("known-secret");
+      }
+    };
+
+    const hosts = ["--claude", "--cursor", "--codex", "--antigravity"];
+    const install = runCli(["install", ...hosts, "--tracker=github"]);
+    expect(install.status, combinedOutput(install)).toBe(0);
+    expectWritten();
+
+    // The repo as an older bkit left it: no line for the keys file, and the keys in the guide.
+    const lines = fs.readFileSync(ignoreFile, "utf-8").split("\n");
+    const older = lines.filter((line) => !keysFiles.includes(line));
+    expect(older).toHaveLength(lines.length - 4);
+    fs.writeFileSync(ignoreFile, older.join("\n"));
+    for (const [i, rel] of keysFiles.entries()) {
+      fs.rmSync(path.join(tmpDir, rel));
+      expect(git("check-ignore", "-q", rel).status, rel).toBe(1);
+      fs.writeFileSync(
+        path.join(tmpDir, dirs[i]!, "bkit-cloud.md"),
+        "BKIT_GH_TOKEN=known-secret\n",
+      );
+    }
+    const upgrade = runCli(["upgrade", "--auto-apply"]);
+    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
+    expectWritten();
+    expect(combinedOutput(install) + combinedOutput(upgrade)).not.toContain("known-secret");
+  });
+
   it("a repo without the Antigravity host gets no Antigravity doc from install or upgrade", () => {
     expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir }).status).toBe(0);
     const pkgPath = path.join(tmpDir, "package.json");
diff --git a/.bkit/core/engine/commands/install/upgrade.ts b/.bkit/core/engine/commands/install/upgrade.ts
index b58aadf36..9f8c0e495 100644
--- a/.bkit/core/engine/commands/install/upgrade.ts
+++ b/.bkit/core/engine/commands/install/upgrade.ts
@@ -65,10 +65,8 @@ import { detectInstalledModules } from "./check.js";
 import { remapTemplateDest } from "../../install/template-copies.js";
 import { syncAreaMap, syncProjectDocs } from "../../install/project-docs.js";
 import {
-  ANTIGRAVITY_CLOUD_RELPATH,
-  CLAUDE_CLOUD_RELPATH,
-  CODEX_CLOUD_RELPATH,
-  CURSOR_CLOUD_RELPATH,
+  CLOUD_GUIDE_RELPATHS,
+  cloudGuideLogNote,
   writeClaudeCloudDoc,
   writeAntigravityCloudDoc,
   writeCodexCloudDoc,
@@ -768,18 +766,10 @@ export async function runUpgradeCommand(upgradeFlags: UpgradeFlags): Promise<voi
         const relPath = remapTemplateDest(entRel);
         // Each cloud host's `bkit-cloud.md` is a GENERATED output file (the write*CloudDoc
         // functions of install/cloud-env.ts), not a payload
-        // file to reconcile: install/upgrade regenerate them with resolved secret values,
-        // so the raw source is never a byte-match and the walk must never drift-flag or
-        // overwrite them. Regenerated explicitly in the runUpgrade block below
-        // (host-gated, non-dry-run).
-        if (
-          relPath === CLAUDE_CLOUD_RELPATH ||
-          relPath === CURSOR_CLOUD_RELPATH ||
-          relPath === CODEX_CLOUD_RELPATH ||
-          relPath === ANTIGRAVITY_CLOUD_RELPATH
-        ) {
-          continue;
-        }
+        // file to reconcile: install/upgrade render them for this repo and machine, so the
+        // raw source is never a byte-match and the walk must never drift-flag or overwrite
+        // them. Regenerated explicitly in the runUpgrade block below (host-gated, non-dry-run).
+        if (Object.values(CLOUD_GUIDE_RELPATHS).includes(relPath)) continue;
         if (relPath === MCP_ROOT_RELPATH || relPath === CURSOR_MCP_RELPATH) continue;
         const entry = entryByPath.get(relPath);
         const ownerModule = entry?.module;
@@ -1052,45 +1042,28 @@ export async function runUpgradeCommand(upgradeFlags: UpgradeFlags): Promise<voi
     );
   }
 
-  // Regenerate `.claude/bkit-cloud.md` (excluded from the payload walk above — it is a
-  // generated, untracked, secret-bearing OUTPUT file). Claude-host-gated so upgrade
-  // never force-creates it for a non-claude repo; non-dry-run so `bkit check` never
-  // writes resolved secrets. Rotated secrets / version bumps reach the paste doc via
-  // the same helper install uses (runClaudeModule). Untracked → not in canonicalHashes.
-  // What enrich recorded this upgrade, threaded into the one .bkit/version writer.
-  // null = not determined (dry run / no settings file) -> keep the prior record.
-  let upgradeClaudeAllowDerived: readonly string[] | null = null;
-  if (!upgradeFlags.dryRun && renderModules.has("claude") && tokens) {
-    if (writeClaudeCloudDoc(process.cwd(), tokens)) {
-      console.log(
-        `${LOG_PREFIX} upgrade: .claude/bkit-cloud.md (regenerated — gitignored, holds resolved secrets)`,
-      );
+  // Regenerate each cloud host's guide and keys file, the same helpers install uses
+  // (install/cloud-env.ts). After runUpgrade, whose walk wrote the `.gitignore` lines that keep
+  // them out of git. Host-gated so upgrade never force-creates them; non-dry-run so `bkit check`
+  // never writes secrets. Untracked → not in canonicalHashes.
+  if (!upgradeFlags.dryRun && tokens) {
+    for (const [host, writeCloudDoc] of [
+      ["claude", writeClaudeCloudDoc],
+      ["cursor", writeCursorCloudDoc],
+      ["codex", writeCodexCloudDoc],
+      ["antigravity", writeAntigravityCloudDoc],
+    ] as const) {
+      if (renderModules.has(host) && writeCloudDoc(process.cwd(), tokens)) {
+        console.log(
+          `${LOG_PREFIX} upgrade: ${CLOUD_GUIDE_RELPATHS[host]} (regenerated — ${cloudGuideLogNote(host)})`,
+        );
+      }
     }
   }
 
-  // Same for the Cursor, Codex and Antigravity docs — host-gated twins, excluded from the
-  // payload walk above for the same reason as the Claude doc.
-  if (!upgradeFlags.dryRun && renderModules.has("cursor") && tokens) {
-    if (writeCursorCloudDoc(process.cwd(), tokens)) {
-      console.log(
-        `${LOG_PREFIX} upgrade: .cursor/bkit-cloud.md (regenerated — gitignored, holds resolved secrets)`,
-      );
-    }
-  }
-  if (!upgradeFlags.dryRun && renderModules.has("codex") && tokens) {
-    if (writeCodexCloudDoc(process.cwd(), tokens)) {
-      console.log(
-        `${LOG_PREFIX} upgrade: .codex/bkit-cloud.md (regenerated — gitignored, holds resolved secrets)`,
-      );
-    }
-  }
-  if (!upgradeFlags.dryRun && renderModules.has("antigravity") && tokens) {
-    if (writeAntigravityCloudDoc(process.cwd(), tokens)) {
-      console.log(
-        `${LOG_PREFIX} upgrade: ${ANTIGRAVITY_CLOUD_RELPATH} (regenerated — gitignored, holds resolved secrets)`,
-      );
-    }
-  }
+  // What enrich recorded this upgrade, threaded into the one .bkit/version writer.
+  // null = not determined (dry run / no settings file) -> keep the prior record.
+  let upgradeClaudeAllowDerived: readonly string[] | null = null;
 
   // Network allowlist + MCP allows — OpenCode from renderOpencodeJson; Claude enrich
   // below; `.bkit/allowlist.json` in renderManagedOutputs above; Cursor
diff --git a/.bkit/core/engine/commands/workflow/runtime.test.ts b/.bkit/core/engine/commands/workflow/runtime.test.ts
index f1acca1ee..ad5642096 100644
--- a/.bkit/core/engine/commands/workflow/runtime.test.ts
+++ b/.bkit/core/engine/commands/workflow/runtime.test.ts
@@ -147,7 +147,12 @@ describe("bkit runtime detect — the table", () => {
     fs.mkdirSync(path.join(cwd, ".bkit"));
     fs.writeFileSync(path.join(bin, "pnpm"), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
     expect((await detect()).json.runtime).toBe("LOCAL");
-    const ran = spawnSync("bash", ["-c", install], { cwd, encoding: "utf-8" });
+    // The command puts /usr/local/bin first on PATH, so it is pointed at the stub's folder.
+    expect(install, "no /usr/local/bin to point at the pnpm stub").toContain("/usr/local/bin");
+    const ran = spawnSync("bash", ["-c", install.replaceAll("/usr/local/bin", bin)], {
+      cwd,
+      encoding: "utf-8",
+    });
     expect(ran.status, ran.stderr).toBe(0);
     expect((await detect()).json.runtime).toBe("CLOUD_CURSOR");
   });
diff --git a/.bkit/core/engine/commands/workflow/time-split.test.ts b/.bkit/core/engine/commands/workflow/time-split.test.ts
index 05bdf2c14..50ef7b519 100644
--- a/.bkit/core/engine/commands/workflow/time-split.test.ts
+++ b/.bkit/core/engine/commands/workflow/time-split.test.ts
@@ -282,4 +282,91 @@ describe("time-split", () => {
     expect(lockWaitSpans).toEqual([[T0 + 2 * MIN, T0 + 5 * MIN]]);
     expect(testSpans).toEqual([]);
   });
+
+  it("closes an owner pause on the first owner decision-answer", () => {
+    const answer = (min: number) => ({
+      type: "decision-answer",
+      workflow: "build",
+      at: isoAt(min),
+      file: "build-decision-1-1.md",
+      q: 1,
+      answer: "Accept",
+      by: "owner",
+    });
+    const paused: Array<Record<string, unknown>> = [
+      // No pause is open yet, so this answer adds no stop.
+      answer(1),
+      { type: "owner-pause", workflow: "build", at: isoAt(5), reason: "decision" },
+      answer(12),
+    ];
+    const closed = [
+      {
+        start: T0 + 5 * MIN,
+        end: T0 + 12 * MIN,
+        ms: 7 * MIN,
+        open: false,
+        reason: "decision",
+      },
+    ];
+    expect(ownerStops(paused)).toEqual(closed);
+
+    const later = [
+      ...paused,
+      answer(20),
+      { type: "owner-answer", workflow: "build", at: isoAt(30) },
+    ];
+    expect(ownerStops(later)).toEqual(closed);
+  });
+
+  it("closes an owner pause on a manager decision-answer, not on a worker or rerun row", () => {
+    const unanswered: Array<Record<string, unknown>> = [
+      { type: "owner-pause", workflow: "build", at: isoAt(5), reason: "decision" },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: isoAt(8),
+        point: "plan-review",
+        question: "Which option?",
+        chose: "A",
+        reason: "recommended",
+        by: "worker",
+        why: "headless",
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: isoAt(10),
+        file: "build-decision-1-1.md",
+        q: 1,
+        answer: "Try again",
+        by: "owner",
+        why: "rerun",
+      },
+    ];
+    expect(ownerStops(unanswered)).toEqual([
+      { start: T0 + 5 * MIN, end: null, ms: null, open: true, reason: "decision" },
+    ]);
+
+    const answered = [
+      ...unanswered,
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: isoAt(16),
+        file: "build-decision-1-1.md",
+        q: 1,
+        answer: "Accept",
+        by: "manager",
+      },
+    ];
+    expect(ownerStops(answered)).toEqual([
+      {
+        start: T0 + 5 * MIN,
+        end: T0 + 16 * MIN,
+        ms: 11 * MIN,
+        open: false,
+        reason: "decision",
+      },
+    ]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/time-split.ts b/.bkit/core/engine/commands/workflow/time-split.ts
index d98828ebc..78a37fadb 100644
--- a/.bkit/core/engine/commands/workflow/time-split.ts
+++ b/.bkit/core/engine/commands/workflow/time-split.ts
@@ -176,8 +176,17 @@ function spansTotalMs(spans: Span[]): number {
   return total;
 }
 
+function endsOwnerStop(r: Record<string, unknown>): boolean {
+  if (r.type === "owner-answer") return true;
+  return (
+    r.type === "decision-answer" && (r.by === "owner" || r.by === "manager") && r.why !== "rerun"
+  );
+}
+
 /**
- * Owner pause stops from `owner-pause` / `owner-answer` rows.
+ * Owner pause stops. A stop runs from an `owner-pause` row to the next `owner-answer` row, or to
+ * the next `decision-answer` row by the owner or the manager that is not an automatic re-run,
+ * whichever comes first.
  * Consecutive `owner-pause` rows while already paused coalesce into the same stop.
  * When `closeOpenAtMs` is provided, an unanswered stop closes at that timestamp (still marked `open: true`).
  */
@@ -194,7 +203,7 @@ export function ownerStops(
       if (open === null) {
         open = { start: at, reason: typeof r.reason === "string" ? r.reason : null };
       }
-    } else if (r.type === "owner-answer" && open !== null) {
+    } else if (open !== null && endsOwnerStop(r)) {
       const end = Math.max(open.start, at);
       stops.push({
         start: open.start,
diff --git a/.bkit/core/engine/install/cloud-env.integration.test.ts b/.bkit/core/engine/install/cloud-env.integration.test.ts
index 7d530c249..a724e085f 100644
--- a/.bkit/core/engine/install/cloud-env.integration.test.ts
+++ b/.bkit/core/engine/install/cloud-env.integration.test.ts
@@ -1,6 +1,6 @@
-// T4 — five-surface egress fan-out parity.
+// T4 — egress fan-out parity.
 //
-// One derived set reaches five places that encode it differently. This asserts the
+// One derived set reaches three places that encode it differently. This asserts the
 // single derived union is present in every surface after a REAL install — no mocks at
 // the install boundary.
 //
@@ -14,7 +14,6 @@ import { spawnSync } from "node:child_process";
 import { afterEach, beforeEach, describe, expect, it } from "vitest";
 import {
   BKIT_SHIPPED_NETWORK_DOMAINS,
-  BKIT_SHIPPED_NETWORK_HOSTS,
   renderCloudContextFetchProvision,
   writeCodexCloudDoc,
 } from "./cloud-env";
@@ -40,9 +39,9 @@ const here = path.dirname(new URL(import.meta.url).pathname);
 const bkitInstallPath = path.resolve(here, "../cli.ts");
 const read = (rel: string) => fs.readFileSync(path.join(tmpDir, rel), "utf-8");
 
-describe("T4 — the derived egress set reaches all five surfaces", () => {
+describe("T4 — the derived egress set reaches every surface", () => {
   it.each(["github", "linear", "jira"] as const)(
-    "--tracker=%s: cloud paste, hook allowlist, claude WebFetch and opencode bash globs all name it",
+    "--tracker=%s: the hook allowlist and claude WebFetch name it, and no cloud doc does",
     (tracker) => {
       fs.writeFileSync(
         path.join(tmpDir, "package.json"),
@@ -92,26 +91,19 @@ describe("T4 — the derived egress set reaches all five surfaces", () => {
       };
       const opencode = read(path.join(".opencode", "opencode.json"));
       for (const probe of probes) {
-        // 1 — Claude cloud paste fence (apex + wildcard)
-        expect(claudeCloud).toContain(`\n${probe}\n`);
-        expect(claudeCloud).toContain(`\n*.${probe}\n`);
+        // 1 — no cloud doc lists domains: the hosts' network is open
+        for (const doc of [claudeCloud, cursorCloud, codexCloud]) {
+          expect(doc).not.toContain(`\n${probe}\n`);
+        }
 
-        // 2 — Cursor cloud paste fence (exact hosts, no wildcard)
-        expect(cursorCloud).toContain(probe);
-        expect(cursorCloud).not.toContain(`*.${probe}`);
-
-        // 2b — Codex cloud paste fence (exact hosts, no wildcard)
-        expect(codexCloud).toContain(probe);
-        expect(codexCloud).not.toContain(`*.${probe}`);
-
-        // 3 — .bkit/allowlist.json domains (every host's guardrails hook)
+        // 2 — .bkit/allowlist.json domains (every host's guardrails hook)
         expect(allowlist.domains).toContain(probe);
 
-        // 4 — .claude/settings.json WebFetch grants
+        // 3 — .claude/settings.json WebFetch grants
         expect(settings.permissions.allow).toContain(`WebFetch(domain:${probe})`);
       }
 
-      // 5 — .opencode/opencode.json allows the fetch tool outright; the guard hook judges the host
+      // 4 — .opencode/opencode.json allows the fetch tool outright; the guard hook judges the host
       expect(
         (JSON.parse(opencode) as { permission: { webfetch: string } }).permission.webfetch,
       ).toBe("allow");
@@ -127,12 +119,6 @@ describe("T4 — the derived egress set reaches all five surfaces", () => {
       // template assertion).
       const hook = read(path.join(".cursor", "hooks", "bkit-guardrails.cjs"));
       expect(hook).not.toContain("SHIPPED_NETWORK_BASES");
-
-      // Every shipped HOST reaches the Cursor surfaces, not just the probes.
-      for (const host of BKIT_SHIPPED_NETWORK_HOSTS) {
-        expect(cursorCloud, `${host} missing from .cursor/bkit-cloud.md`).toContain(host);
-        expect(codexCloud, `${host} missing from .codex/bkit-cloud.md`).toContain(host);
-      }
     },
     180_000,
   );
@@ -214,118 +200,6 @@ describe("cloud install script pieces, run by bash", () => {
     expect(res.stdout).toContain(`pnpm install --frozen-lockfile in ${fs.realpathSync(tmpDir)}`);
   });
 
-  const extractCodexAllowlistCheck = (): string => {
-    writeCodexCloudDoc(tmpDir, { DEFAULT_BRANCH: "main", PROJECT_NAME: "p", REPO_SLUG: "o/p" });
-    const doc = read(".codex/bkit-cloud.md");
-    const script = String(/```bash\n(#!\/bin\/bash\n[\s\S]*?)```/.exec(doc)?.[1]);
-    const lines = script.split("\n");
-    const from = lines.findIndex((l) => l.includes(".bkit/allowlist.json"));
-    const to = lines.findIndex((l) => l.startsWith('echo "cloud setup done:'));
-    expect(from, "Codex install script has no .bkit/allowlist.json compare block").toBeGreaterThan(
-      0,
-    );
-    expect(to).toBeGreaterThan(from);
-    return ["set -euo pipefail", ...lines.slice(from, to), "echo carried-on"].join("\n");
-  };
-
-  const buildNoJqBin = (): string => {
-    const noJqBin = path.join(tmpDir, "no-jq-bin");
-    fs.mkdirSync(noJqBin, { recursive: true });
-    for (const tool of ["bash", "sh"]) {
-      const found = spawnSync("which", [tool], { encoding: "utf-8" }).stdout.trim();
-      if (found) fs.symlinkSync(found, path.join(noJqBin, tool));
-    }
-    return noJqBin;
-  };
-
-  const withoutFingerprintEnv = (): NodeJS.ProcessEnv => {
-    const { BKIT_CLOUD_ALLOWLIST_FINGERPRINT: _fp, ...env } = process.env;
-    return env;
-  };
-
-  it("Codex Install script allowlist check warns once naming .codex/bkit-cloud.md for a differing variable", () => {
-    const snippet = extractCodexAllowlistCheck();
-    writeFile(
-      ".bkit/allowlist.json",
-      JSON.stringify({
-        domains: ["github.com"],
-        fingerprint: "11111111",
-        widenedFingerprint: "abcd1234",
-      }),
-    );
-    const baseEnv = withoutFingerprintEnv();
-
-    const differing = bash(snippet, { ...baseEnv, BKIT_CLOUD_ALLOWLIST_FINGERPRINT: "deadbeef" });
-    expect(differing.status).toBe(0);
-    expect(differing.stdout).toBe("carried-on\n");
-    expect(differing.stderr.trim().split("\n")).toHaveLength(1);
-    expect(differing.stderr).toContain(".codex/bkit-cloud.md § Network access");
-    expect(differing.stderr).toContain("deadbeef");
-    expect(differing.stderr).toContain("abcd1234");
-
-    const unset = bash(snippet, baseEnv);
-    expect(unset.status).toBe(0);
-    expect(unset.stdout).toBe("carried-on\n");
-    expect(unset.stderr.trim().split("\n")).toHaveLength(1);
-    expect(unset.stderr).toContain(".codex/bkit-cloud.md § Network access");
-    expect(unset.stderr).toContain("BKIT_CLOUD_ALLOWLIST_FINGERPRINT");
-    expect(unset.stderr).toContain("abcd1234");
-
-    const malformed = bash(snippet, {
-      ...baseEnv,
-      BKIT_CLOUD_ALLOWLIST_FINGERPRINT: "not-hex-SECRET-value",
-    });
-    expect(malformed.status).toBe(0);
-    expect(malformed.stdout).toBe("carried-on\n");
-    expect(malformed.stderr.trim().split("\n")).toHaveLength(1);
-    expect(malformed.stderr).toContain(".codex/bkit-cloud.md § Network access");
-    expect(malformed.stderr).toContain("abcd1234");
-    expect(malformed.stderr).not.toContain("not-hex-SECRET-value");
-  });
-
-  it("Codex Install script allowlist check is silent for a matching variable", () => {
-    const snippet = extractCodexAllowlistCheck();
-    const baseEnv = withoutFingerprintEnv();
-
-    // Missing allowlist.json skips silently.
-    const missing = bash(snippet, baseEnv);
-    expect(missing.status).toBe(0);
-    expect(missing.stdout).toBe("carried-on\n");
-    expect(missing.stderr).toBe("");
-
-    // Older install without widenedFingerprint skips silently.
-    writeFile(
-      ".bkit/allowlist.json",
-      JSON.stringify({ domains: ["github.com"], fingerprint: "11111111" }),
-    );
-    const noField = bash(snippet, baseEnv);
-    expect(noField.status).toBe(0);
-    expect(noField.stdout).toBe("carried-on\n");
-    expect(noField.stderr).toBe("");
-
-    // Matching widenedFingerprint is silent.
-    writeFile(
-      ".bkit/allowlist.json",
-      JSON.stringify({
-        domains: ["github.com"],
-        fingerprint: "11111111",
-        widenedFingerprint: "abcd1234",
-      }),
-    );
-    const matching = bash(snippet, { ...baseEnv, BKIT_CLOUD_ALLOWLIST_FINGERPRINT: "abcd1234" });
-    expect(matching.status).toBe(0);
-    expect(matching.stdout).toBe("carried-on\n");
-    expect(matching.stderr).toBe("");
-
-    // Missing jq skips with one line and carries on.
-    const withoutJq = bash(snippet, { ...baseEnv, PATH: buildNoJqBin() });
-    expect(withoutJq.status).toBe(0);
-    expect(withoutJq.stdout).toBe("carried-on\n");
-    expect(withoutJq.stderr.trim().split("\n")).toHaveLength(1);
-    expect(withoutJq.stderr).toMatch(/jq/i);
-    expect(withoutJq.stderr).toMatch(/skip/i);
-  });
-
   it("names each failing provision block with its last error line, keeps going, and never fails the install", () => {
     writeFile(
       ".agents/context.md",
@@ -400,9 +274,6 @@ describe("cloud install script pieces, run by bash", () => {
     ) => {
       writeFile(".agents/context.md", contextMd);
       writeFile("node_modules/.bin/bkit", bkit, 0o755);
-      // A matching allowlist fingerprint keeps the fingerprint warnings, which also print on
-      // stdout, out of these provisioning cases.
-      writeFile(".bkit/allowlist.json", '{"domains":["example.com"],"fingerprint":"abcd1234"}\n');
       const {
         GH_TOKEN: _gh,
         GITHUB_TOKEN: _github,
@@ -423,7 +294,6 @@ describe("cloud install script pieces, run by bash", () => {
           CLAUDE_CODE_REMOTE: "true",
           CLAUDE_PROJECT_DIR: tmpDir,
           NODE_NO_WARNINGS: "1",
-          BKIT_CLOUD_ALLOWLIST_FINGERPRINT: "abcd1234",
         },
       });
     };
diff --git a/.bkit/core/engine/install/cloud-env.test.ts b/.bkit/core/engine/install/cloud-env.test.ts
index 314fd02da..41064cd48 100644
--- a/.bkit/core/engine/install/cloud-env.test.ts
+++ b/.bkit/core/engine/install/cloud-env.test.ts
@@ -2,7 +2,7 @@ import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { afterEach, beforeEach, describe, expect, it } from "vitest";
+import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 import {
   UNAVAILABLE_RELPATH,
   parseEnvrc,
@@ -10,8 +10,10 @@ import {
   resolveConsumerPnpm,
   renderCorepackLine,
   resolveCloudEnvVars,
+  renderCloudAgentRoute,
   renderCloudEnvBlock,
   renderCloudEnvNotes,
+  renderCloudKeysFile,
   renderCloudFinalCheck,
   extractContextFetchProvisionRecipes,
   renderCloudContextFetchProvision,
@@ -22,32 +24,27 @@ import {
   writeCursorCliPermissionsArtifact,
   extractMcpServers,
   resolveClaudeDerivedAllows,
-  renderCloudNetworkAllowlist,
   resolveNetworkAllowlist,
-  resolveWidenedNetworkAllowlist,
   cloudRepoPath,
   renderCloudWorkspaceTrust,
   cloudAutoModeEnvironment,
   renderCloudUserSettings,
   BKIT_SHIPPED_NETWORK_DOMAINS,
-  BKIT_SHIPPED_NETWORK_HOSTS,
   deriveEgressEntries,
   proposeEgressBase,
   isIpLiteral,
   writeClaudeCloudDoc,
   extractCloudToolchainScript,
   renderCursorContextFetchProvision,
-  renderCursorNetworkAllowlist,
   writeCursorCloudDoc,
-  renderCodexNetworkAllowlist,
   writeCodexCloudDoc,
   writeAntigravityCloudDoc,
   ANTIGRAVITY_CLOUD_RELPATH,
   CLAUDE_CLOUD_RELPATH,
   CODEX_CLOUD_RELPATH,
   CURSOR_CLOUD_RELPATH,
+  cloudKeysRelpath,
   SESSION_HIJACK_KEYS,
-  egressFingerprint,
 } from "./cloud-env";
 import {
   OPENCODE_PROVIDER_DEFAULTS,
@@ -56,6 +53,7 @@ import {
   MULTI_TENANT_APEXES,
   type OpencodeProvider,
 } from "../shared/egress";
+import { compareSemver } from "../shared/bkit-latest";
 import { isOpencodeProvider } from "../render/models";
 import { readTemplate } from "../render/parts";
 import { parsePins } from "../commands/ci/pins";
@@ -79,11 +77,10 @@ function write(rel: string, content: string): void {
   fs.writeFileSync(abs, content, "utf-8");
 }
 
-/** Lines of the ```dotenv block under `### {heading}`, or null when the section is absent. */
-function envSection(doc: string, heading: "Needed" | "Optional"): string[] | null {
-  const section = doc.split(`### ${heading}\n`)[1]?.split(/\n#{2,3} /)[0];
-  const block = /```dotenv\n([\s\S]*?)\n```/.exec(section ?? "");
-  return block === null ? null : block[1].split("\n");
+/** The lines under `# {heading}` in a keys file, or null when the heading is absent. */
+function envSection(keys: string, heading: "Needed" | "Optional"): string[] | null {
+  const section = `\n${keys}`.split(`\n# ${heading}\n`)[1]?.split("\n# Optional\n")[0];
+  return section === undefined ? null : section.trimEnd().split("\n");
 }
 
 /** The `#!/bin/bash` script that a rendered doc asks the reader to paste. */
@@ -259,12 +256,12 @@ describe("resolveCloudEnvVars", () => {
     ]);
   });
 
-  it.each(SESSION_HIJACK_KEYS)("never lets %s into the paste block", (key) => {
+  it.each(SESSION_HIJACK_KEYS)("never lets %s into the keys file", (key) => {
     write(".envrc", "dotenv_if_exists .bkit/.env");
     write(".bkit/.env", ["BKIT_GH_TOKEN=real", `${key}=sk-must-not-leak`].join("\n"));
 
     const res = resolveCloudEnvVars(tmpDir);
-    const block = renderCloudEnvBlock("codex", res, "abcd1234");
+    const block = renderCloudKeysFile("codex", res);
 
     expect(res.hijackDropped).toContain(key);
     expect(res.included.map(([k]) => k)).not.toContain(key);
@@ -273,7 +270,7 @@ describe("resolveCloudEnvVars", () => {
     expect(block).toContain("BKIT_GH_TOKEN=real");
   });
 
-  it("never lets BKIT_OPENAI_API_KEY into the paste block", () => {
+  it("never lets BKIT_OPENAI_API_KEY into the keys file", () => {
     write(".envrc", "dotenv_if_exists .bkit/.env");
     write(
       ".bkit/.env",
@@ -281,7 +278,7 @@ describe("resolveCloudEnvVars", () => {
     );
 
     const res = resolveCloudEnvVars(tmpDir);
-    const block = renderCloudEnvBlock("codex", res, "abcd1234");
+    const block = renderCloudKeysFile("codex", res);
 
     expect(res.included.map(([k]) => k)).not.toContain("BKIT_OPENAI_API_KEY");
     expect(block).not.toContain("BKIT_OPENAI_API_KEY");
@@ -298,52 +295,54 @@ describe("resolveCloudEnvVars", () => {
   });
 });
 
-describe("renderCloudEnvBlock", () => {
+describe("renderCloudKeysFile / renderCloudEnvBlock", () => {
   const tracker = (name: string) =>
     write("package.json", JSON.stringify({ name: "c", bkit: { tracker: { default: name } } }));
 
-  it("splits needed from optional keys and opens with the network-list check value", () => {
+  it("splits needed from optional keys, and the guide names them without a value", () => {
     tracker("linear");
     write(".envrc", "dotenv_if_exists .bkit/.env");
     write(
       ".bkit/.env",
       [
         "APP_URL=https://x",
-        "BKIT_JIRA_API_KEY=jira",
+        "BKIT_JIRA_API_KEY=jira-value",
         "BKIT_LINEAR_API_KEY=lin",
         "BKIT_OTHER=o",
         "BKIT_GH_TOKEN=real",
       ].join("\n"),
     );
-    const block = renderCloudEnvBlock("codex", resolveCloudEnvVars(tmpDir), "abcd1234");
-    expect(envSection(block, "Needed")).toEqual([
-      "BKIT_CLOUD_ALLOWLIST_FINGERPRINT=abcd1234",
-      "NODE_USE_ENV_PROXY=1",
+    const res = resolveCloudEnvVars(tmpDir);
+    const keys = renderCloudKeysFile("codex", res);
+    expect(envSection(keys, "Needed")).toEqual([
       "BKIT_GH_TOKEN=real",
       "BKIT_LINEAR_API_KEY=lin",
       "APP_URL=https://x",
     ]);
-    expect(envSection(block, "Optional")).toEqual(["BKIT_JIRA_API_KEY=jira", "BKIT_OTHER=o"]);
-  });
+    expect(envSection(keys, "Optional")).toEqual(["BKIT_JIRA_API_KEY=jira-value", "BKIT_OTHER=o"]);
 
-  it("carries the current check value once when an env file holds an old one", () => {
-    write(".envrc", "dotenv_if_exists .bkit/.env");
-    write(".bkit/.env", "BKIT_GH_TOKEN=real\nBKIT_CLOUD_ALLOWLIST_FINGERPRINT=00000000");
-    const block = renderCloudEnvBlock("codex", resolveCloudEnvVars(tmpDir), "abcd1234");
-    expect(block.match(/^BKIT_CLOUD_ALLOWLIST_FINGERPRINT=.*$/gm)).toEqual([
-      "BKIT_CLOUD_ALLOWLIST_FINGERPRINT=abcd1234",
-    ]);
+    const guide = renderCloudEnvBlock("codex", res);
+    const bullet = (heading: string) => guide.split("\n").find((l) => l.includes(`# ${heading}`));
+    expect(bullet("Needed")).toMatch(/`BKIT_GH_TOKEN`, `BKIT_LINEAR_API_KEY`, `APP_URL`/);
+    expect(bullet("Optional")).toMatch(/`BKIT_JIRA_API_KEY`, `BKIT_OTHER`/);
+    expect(guide).not.toMatch(/^[A-Z_]+=/m);
+    expect(guide).not.toContain("https://x");
+    expect(guide).not.toContain("jira-value");
   });
 
   it("emits a placeholder line for an absent baseline token, and no empty optional section", () => {
     write(".envrc", "dotenv_if_exists .bkit/.env");
     write(".bkit/.env", "APP_URL=https://x");
-    const block = renderCloudEnvBlock("codex", resolveCloudEnvVars(tmpDir), "abcd1234");
-    const lines = envSection(block, "Needed")!;
-    expect(lines[2]).toMatch(/^BKIT_GH_TOKEN=<PAT/);
-    expect(lines[3]).toBe("APP_URL=https://x");
-    expect(lines).toHaveLength(4);
-    expect(envSection(block, "Optional")).toBeNull();
+    const res = resolveCloudEnvVars(tmpDir);
+    const keys = renderCloudKeysFile("codex", res);
+    const lines = envSection(keys, "Needed")!;
+    expect(lines[0]).toMatch(/^BKIT_GH_TOKEN=<PAT/);
+    expect(lines[1]).toBe("APP_URL=https://x");
+    expect(lines).toHaveLength(2);
+    expect(envSection(keys, "Optional")).toBeNull();
+    const guide = renderCloudEnvBlock("codex", res);
+    expect(guide).not.toContain("<PAT");
+    expect(guide).not.toContain("# Optional");
   });
 
   it.each([
@@ -352,28 +351,21 @@ describe("renderCloudEnvBlock", () => {
     ["codex", /anyone who can start a task in this environment/],
     ["antigravity", /Code and commands that run in the environment can read/],
   ] as const)("%s: says the first check needs no keys and who can read them", (host, readers) => {
-    const block = renderCloudEnvBlock(host, resolveCloudEnvVars(tmpDir), "abcd1234");
+    const block = renderCloudEnvBlock(host, resolveCloudEnvVars(tmpDir));
     const prose = block.replaceAll("\n", " ");
     expect(prose).toMatch(/first check[^.]*needs no keys/i);
     expect(prose).toMatch(readers);
   });
 
-  it.each(["claude", "cursor", "antigravity"] as const)(
-    "%s: carries no proxy switch, which only Codex needs",
+  it.each(["claude", "cursor", "codex", "antigravity"] as const)(
+    "%s: the guide names the keys file and leaves its comment lines out of the paste",
     (host) => {
-      const block = renderCloudEnvBlock(host, resolveCloudEnvVars(tmpDir), "abcd1234");
-      expect(block).not.toContain("NODE_USE_ENV_PROXY");
+      const prose = renderCloudEnvBlock(host, resolveCloudEnvVars(tmpDir)).replaceAll("\n", " ");
+      expect(prose).toContain(`\`${cloudKeysRelpath(host)}\``);
+      expect(prose).toMatch(/your own editor/);
+      expect(prose).toMatch(/Leave out the comment lines/);
     },
   );
-
-  it("carries no check value for a host with no network list", () => {
-    write(".envrc", "dotenv_if_exists .bkit/.env");
-    write(".bkit/.env", "BKIT_GH_TOKEN=real\nBKIT_CLOUD_ALLOWLIST_FINGERPRINT=00000000");
-    const block = renderCloudEnvBlock("antigravity", resolveCloudEnvVars(tmpDir), null);
-    expect(envSection(block, "Needed")).toEqual(["BKIT_GH_TOKEN=real"]);
-    expect(block).not.toContain("BKIT_CLOUD_ALLOWLIST_FINGERPRINT");
-    expect(block).not.toContain("network list");
-  });
 });
 
 describe("cloud env values that need care", () => {
@@ -384,14 +376,17 @@ describe("cloud env values that need care", () => {
     write(".envrc", "dotenv_if_exists .bkit/.env");
     write(".bkit/.env", `BKIT_GH_TOKEN=real\n${env}`);
     const res = resolveCloudEnvVars(tmpDir);
-    return { block: renderCloudEnvBlock(host, res, null), notes: renderCloudEnvNotes(host, res) };
+    const notes = renderCloudEnvBlock(host, res) + renderCloudEnvNotes(host, res);
+    return { block: renderCloudKeysFile(host, res), notes };
   }
 
   it("claude: carries a value over several lines in quotes", () => {
     const { block, notes } = rendered("claude", `APP_PEM='${PEM}'\nAFTER=1`);
     expect(block).toContain(`\nAPP_PEM="${PEM}"\nAFTER=1\n`);
-    expect(notes).toContain("_3 vars resolved");
-    expect(notes).not.toContain("APP_PEM");
+    expect(notes).toContain("holds 3 keys");
+    expect(notes).toMatch(/^- [^\n]*`# Needed`[^\n]*`APP_PEM`/m);
+    expect(notes).not.toMatch(/Left out[^\n]*`APP_PEM`/);
+    expect(notes).not.toContain("BEGIN KEY");
   });
 
   it.each(["cursor", "codex", "antigravity"] as const)(
@@ -401,7 +396,7 @@ describe("cloud env values that need care", () => {
       expect(block).not.toContain("APP_PEM");
       expect(block).not.toContain("BEGIN KEY");
       expect(block).toContain("\nAFTER=1\n");
-      expect(notes).toContain("_2 vars resolved");
+      expect(notes).toContain("holds 2 keys");
       expect(notes).toMatch(/^- \*\*Left out[^\n]*`APP_PEM`/m);
       expect(notes).not.toContain("BEGIN KEY");
     },
@@ -411,7 +406,7 @@ describe("cloud env values that need care", () => {
     const { block, notes } = rendered(host, 'APP_PEM="-----BEGIN\nc2VjcmV0==\nAFTER=1');
     expect(block).not.toContain("APP_PEM");
     expect(block).toContain("\nAFTER=1\n");
-    expect(notes).toContain("_2 vars resolved");
+    expect(notes).toContain("holds 2 keys");
     expect(notes).toMatch(/^- \*\*Left out[^\n]*quote[^\n]*`APP_PEM`/m);
     expect(block + notes).not.toContain("c2VjcmV0");
     expect(block + notes).not.toContain("-----BEGIN");
@@ -430,7 +425,7 @@ describe("cloud env values that need care", () => {
         "PLAIN=x y",
       ].join("\n"),
     );
-    expect(envSection(block, "Needed")!.filter((l) => !/^(BKIT_|NODE_)/.test(l))).toEqual([
+    expect(envSection(block, "Needed")!.filter((l) => !l.startsWith("BKIT_"))).toEqual([
       'HASH="a # b"',
       'FRAGMENT="https://x/#top"',
       'PADDED=" x "',
@@ -466,7 +461,7 @@ describe("renderCloudEnvNotes", () => {
       ["BKIT_GH_TOKEN=x", "BKIT_ANTHROPIC_API_KEY=y", "SECRET_DROP=z", "EMPTY="].join("\n"),
     );
     const notes = renderCloudEnvNotes("claude", resolveCloudEnvVars(tmpDir));
-    expect(notes).toContain("resolved");
+    expect(notes).toContain("holds 1 key from `.bkit/.env`");
     expect(notes).toContain("SECRET_DROP");
     expect(notes).toContain("BKIT_ANTHROPIC_API_KEY");
     expect(notes).toContain("EMPTY");
@@ -487,6 +482,7 @@ describe("renderCloudEnvNotes", () => {
     write("package.json", JSON.stringify({ name: "x" }));
     const notes = renderCloudEnvNotes("claude", resolveCloudEnvVars(tmpDir));
     expect(notes).toContain("No `.envrc` found");
+    expect(notes).not.toContain("above");
     expect(notes).toContain("Copy `.bkit/templates/.envrc` to the repo root");
     expect(notes).not.toContain("seeds one");
   });
@@ -509,7 +505,6 @@ describe("template generation sentinels", () => {
 
   it("template carries the generation sentinels the module substitutes", () => {
     expect(template).toContain("@@CLOUD_CACHE_BUST@@");
-    expect(template).toContain("@@CLOUD_NETWORK_ALLOWLIST@@");
     expect(template).toContain("@@CLOUD_ENV_VARS@@");
     expect(template).toContain("@@CLOUD_ENV_NOTES@@");
     expect(template).toContain("@@CLOUD_COREPACK@@");
@@ -543,14 +538,16 @@ describe("template generation sentinels", () => {
     expect(template.indexOf("@@CLOUD_COREPACK@@")).toBeGreaterThan(pathIdx);
   });
 
-  it("pins a Node major that satisfies package.json engines.node", () => {
+  it("pins a Node version that satisfies the full package.json engines.node floor", () => {
     const pkg = JSON.parse(fs.readFileSync(path.join(pkgRoot, "package.json"), "utf-8")) as {
       engines: { node: string };
     };
-    const minMajor = Number(/^>=(\d+)/.exec(pkg.engines.node)?.[1]);
+    // A floor that names only a major would admit the releases below the full version.
+    const floor = /^>=(\d+\.\d+\.\d+)$/.exec(pkg.engines.node)?.[1];
+    expect(floor, `engines.node ${pkg.engines.node} names a full version`).toBeDefined();
     const nodeVersion = pins(template).get("NODE_VERSION");
-    expect(minMajor).toBeGreaterThan(0);
-    expect(Number(nodeVersion?.split(".")[0])).toBeGreaterThanOrEqual(minMajor);
+    expect(nodeVersion).toBeDefined();
+    expect([0, 1]).toContain(compareSemver(nodeVersion!, floor!));
   });
 
   it("pairs every download *_VERSION with a *_SHA256", () => {
@@ -723,32 +720,9 @@ describe("writeClaudeCloudDoc — end-to-end render (real template)", () => {
     const out = fs.readFileSync(path.join(tmpDir, ".claude", "bkit-cloud.md"), "utf-8");
     expect(out).toMatch(/# cache-bust \d{4}-\d{2}-\d{2}-2\n/);
   });
-
-  it("lists the shipped hosts when no allowed-domains are declared", () => {
-    writeClaudeCloudDoc(tmpDir, TOKENS);
-    const out = fs.readFileSync(path.join(tmpDir, ".claude", "bkit-cloud.md"), "utf-8");
-    // The checkbox keeps PyPI, crates.io, the Go proxy and the cloud SDK hosts reachable,
-    // so the zero-declared path names it too.
-    expect(out).toContain("**Allow package managers**");
-    expect(out).toContain("githubcopilot.com");
-  });
-
-  it("adds the declared allowed-domains to the list", () => {
-    write(
-      ".agents/context.md",
-      "<!-- bkit:end -->\n## Cloud\n\n" +
-        "<!-- allowed-domains:start -->\nsentry.io\n*.vercel.com\n<!-- allowed-domains:end -->\n",
-    );
-    writeClaudeCloudDoc(tmpDir, TOKENS);
-    const out = fs.readFileSync(path.join(tmpDir, ".claude", "bkit-cloud.md"), "utf-8");
-    expect(out).toContain("Choose **Limited**");
-    expect(out).toContain("**Allow package managers**");
-    expect(out).toMatch(/sentry\.io\n\*\.sentry\.io/);
-    expect(out).toMatch(/vercel\.com\n\*\.vercel\.com/);
-  });
 });
 
-describe("extractAllowedDomains / expandAllowedDomains / renderCloudNetworkAllowlist", () => {
+describe("extractAllowedDomains / expandAllowedDomains / resolveNetworkAllowlist", () => {
   it("returns [] when context.md is absent or has no allowed-domains block", () => {
     expect(extractAllowedDomains(tmpDir)).toEqual([]);
     write(".agents/context.md", "<!-- bkit:end -->\nno domains here\n");
@@ -799,32 +773,6 @@ describe("extractAllowedDomains / expandAllowedDomains / renderCloudNetworkAllow
     expect(networkAllowlistBases([])).toEqual([]);
   });
 
-  it("names the current network levels, with a pointer when nothing is declared", () => {
-    const out = renderCloudNetworkAllowlist(tmpDir);
-    expect(out).toContain("Choose **Limited**");
-    expect(out).toContain("**Allowed domains**");
-    expect(out).toContain("**Full**");
-    expect(out).not.toMatch(/\*\*(Custom|Trusted)\*\*|Also include default/);
-    expect(out).toContain("No `allowed-domains` block is declared");
-    expect(out).toContain("```text");
-  });
-
-  it("renderCloudNetworkAllowlist names the .bkit/allowlist.json fingerprint and the BKIT_CLOUD_ALLOWLIST_FINGERPRINT step", () => {
-    write(
-      ".agents/context.md",
-      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nexample.invalid\n<!-- allowed-domains:end -->\n",
-    );
-    const stamp = egressFingerprint(resolveNetworkAllowlist(tmpDir));
-    const out = renderCloudNetworkAllowlist(tmpDir);
-    expect(out).toContain("Allowlist fingerprint `" + stamp + "`");
-    expect(out).toContain("BKIT_CLOUD_ALLOWLIST_FINGERPRINT");
-    expect(out).toContain("operator");
-    expect(out).toContain("unverified");
-    expect(out).not.toContain("Derived set fingerprint");
-    // the stamp covers the consumer union: it differs from the derived-set stamp
-    expect(stamp).not.toBe(egressFingerprint());
-  });
-
   it("resolveNetworkAllowlist stays stack-agnostic until consumer declares domains", () => {
     expect(BKIT_SHIPPED_NETWORK_DOMAINS).not.toContain("vercel.com");
     expect(BKIT_SHIPPED_NETWORK_DOMAINS).not.toContain("supabase.com");
@@ -875,9 +823,11 @@ describe("cloudAutoModeEnvironment / renderCloudUserSettings", () => {
     expect(cloudAutoModeEnvironment(tmpDir)[0]).toBe("$defaults");
   });
 
-  it("names the sandbox in a Host containment entry (default assumes an open-internet dev box)", () => {
+  it("names the sandbox and its open network in a Host containment entry", () => {
     const entries = cloudAutoModeEnvironment(tmpDir);
-    expect(entries.some((e) => e.startsWith("Host containment:"))).toBe(true);
+    const containment = entries.find((e) => e.startsWith("Host containment:"));
+    expect(containment).toContain("open internet access");
+    expect(entries.join("\n")).not.toMatch(/egress|restricted to/);
   });
 
   it("lists every allowlist host exactly once, from the same resolver the other consumers use", () => {
@@ -893,7 +843,7 @@ describe("cloudAutoModeEnvironment / renderCloudUserSettings", () => {
     for (const host of networkAllowlistBases(resolveNetworkAllowlist(tmpDir))) {
       expect(domains!.split(host).length - 1).toBe(1);
     }
-    // Apex-only: the `*.` wildcard forms are an egress-allowlist concern, not prose
+    // Apex-only: the `*.` wildcard forms are for the host match, not prose
     // the classifier reads.
     expect(domains).not.toContain("*.");
   });
@@ -956,54 +906,156 @@ describe("cloud docs — the parts every host shares", () => {
     return fs.readFileSync(path.join(tmpDir, rel), "utf-8");
   };
 
-  /** The lines that are not keys, which open a host's Needed block; Antigravity has none. */
-  const stampLines = (host: (typeof docs)[number][0]): string[] => {
-    if (host === "antigravity") return [];
-    const list = host === "claude" ? resolveNetworkAllowlist : resolveWidenedNetworkAllowlist;
-    const stamp = `BKIT_CLOUD_ALLOWLIST_FINGERPRINT=${egressFingerprint(list(tmpDir))}`;
-    return host === "codex" ? [stamp, "NODE_USE_ENV_PROXY=1"] : [stamp];
+  /** The guide and the keys file that one render writes. */
+  const renderedPair = (
+    host: (typeof docs)[number][0],
+    rel: string,
+    render: (cwd: string, tokens: TokenMap) => boolean,
+  ): { guide: string; keys: string } => {
+    const guide = rendered(rel, render);
+    return { guide, keys: fs.readFileSync(path.join(tmpDir, cloudKeysRelpath(host)), "utf-8") };
   };
 
   it.each(docs)(
-    "%s: splits needed from optional keys and carries the network-list check value",
+    "%s: the values are in the keys file and never in the guide",
     (host, rel, render) => {
-      write(
-        ".agents/context.md",
-        "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nnew-app.example\n<!-- allowed-domains:end -->\n",
-      );
       write(".envrc", "dotenv_if_exists .bkit/.env");
-      write(
-        ".bkit/.env",
-        "BKIT_GH_TOKEN=real\nBKIT_LINEAR_API_KEY=lin\nBKIT_JIRA_API_KEY=jira\nAPP_KEY=app\n",
+      write(".bkit/.env", "BKIT_GH_TOKEN=ghp_known_secret\nBKIT_OTHER=opt_secret\nAPP=app$&secret");
+      const { guide, keys } = renderedPair(host, rel, render);
+      expect(cloudKeysRelpath(host)).toBe(path.join(path.dirname(rel), ".env.bkit-cloud"));
+      expect(keys).toBe(
+        "# Needed\nBKIT_GH_TOKEN=ghp_known_secret\nAPP=app$&secret\n\n# Optional\nBKIT_OTHER=opt_secret\n",
       );
-      const trackerKeys: Record<(typeof ISSUE_TRACKERS)[number], string[]> = {
-        github: [],
-        linear: ["BKIT_LINEAR_API_KEY=lin"],
-        jira: ["BKIT_JIRA_API_KEY=jira"],
-        none: [],
+      expect(guide).not.toMatch(/known_secret|opt_secret|app\$&secret/);
+      expect(guide).not.toMatch(/CONTAINS REAL SECRETS|holds resolved secrets/);
+      expect(guide).toContain(`\`${cloudKeysRelpath(host)}\``);
+    },
+  );
+
+  it.each(docs)("%s: a guide without values also has no placeholder line", (host, rel, render) => {
+    const { guide, keys } = renderedPair(host, rel, render);
+    expect(keys).toMatch(/^# Needed\nBKIT_GH_TOKEN=<PAT/);
+    expect(guide).not.toMatch(/BKIT_GH_TOKEN=|<PAT/);
+  });
+
+  it.each(docs)("%s: the keys file is 0600, new or over a wider one", (host, rel, render) => {
+    const abs = path.join(tmpDir, cloudKeysRelpath(host));
+    const mode = () => fs.statSync(abs).mode & 0o777;
+    rendered(rel, render);
+    expect(mode()).toBe(0o600);
+    fs.writeFileSync(abs, "BKIT_GH_TOKEN=old\n");
+    fs.chmodSync(abs, 0o644);
+    // A handle on the readable file must never see the new keys.
+    const reader = fs.openSync(abs, "r");
+    write(".envrc", "dotenv_if_exists .bkit/.env");
+    write(".bkit/.env", "BKIT_GH_TOKEN=new");
+    rendered(rel, render);
+    expect(mode()).toBe(0o600);
+    expect(fs.readFileSync(abs, "utf-8")).toBe("# Needed\nBKIT_GH_TOKEN=new\n");
+    expect(fs.readFileSync(reader, "utf-8")).not.toContain("new");
+    fs.closeSync(reader);
+  });
+
+  it.each(docs)("%s: no keys file where git would pick it up", (host, rel, render) => {
+    const { GIT_DIR: _dir, GIT_WORK_TREE: _tree, GIT_INDEX_FILE: _index, ...env } = process.env;
+    expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir, env }).status).toBe(0);
+    const abs = path.join(tmpDir, cloudKeysRelpath(host));
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+    write(".envrc", "dotenv_if_exists .bkit/.env");
+    write(".bkit/.env", "BKIT_GH_TOKEN=ghp_known_secret");
+    rendered(rel, render);
+    expect(fs.existsSync(abs)).toBe(false);
+    expect(warn.mock.calls.flat().join("\n")).toContain(cloudKeysRelpath(host));
+    expect(warn.mock.calls.flat().join("\n")).not.toContain("ghp_known_secret");
+    warn.mockRestore();
+    write(".gitignore", ".env.*\n");
+    rendered(rel, render);
+    expect(fs.existsSync(abs)).toBe(true);
+  });
+
+  it.each([
+    ["claude", CLAUDE_CLOUD_RELPATH, writeClaudeCloudDoc, "§ 4"],
+    ["cursor", CURSOR_CLOUD_RELPATH, writeCursorCloudDoc, "§ 4"],
+    ["codex", CODEX_CLOUD_RELPATH, writeCodexCloudDoc, "§ 5"],
+    ["antigravity", ANTIGRAVITY_CLOUD_RELPATH, writeAntigravityCloudDoc, "§ 4"],
+  ] as const)("%s: carries the agent route before § 1", (host, rel, render, keysSection) => {
+    const guide = rendered(rel, render);
+    const route = renderCloudAgentRoute(host);
+    expect(guide).toContain(route);
+    expect(guide.indexOf(route)).toBeLessThan(guide.indexOf("\n## 1 · "));
+    const message = /```text\n([\s\S]*?)\n```/.exec(route)![1]!;
+    expect(message).toContain(rel);
+    const keysLine = message.split("\n").find((l) => l.includes(cloudKeysRelpath(host)))!;
+    expect(keysLine).toContain("NEVER");
+    expect(keysLine).toContain(keysSection);
+    expect(message).toMatch(/NEVER read or take a screenshot of a page while it shows key values/);
+    // The section it points at is the one that holds the keys step.
+    const section = guide.split(`\n## ${keysSection.slice(2)} · `)[1]!.split("\n## ")[0]!;
+    expect(section).toContain(`\`${cloudKeysRelpath(host)}\``);
+  });
+
+  it("each host's agent route holds only the steps that host has", () => {
+    const route = (host: (typeof docs)[number][0]) => renderCloudAgentRoute(host);
+    expect(route("claude")).toContain("**Add environment**");
+    expect(route("cursor")).toMatch(/whole account/);
+    expect(route("codex")).toMatch(/\*\*Who can use\*\*/);
+    expect(route("antigravity")).toMatch(/permission preset/i);
+    expect(route("antigravity")).not.toContain("package.json");
+    for (const host of ["claude", "cursor", "codex"] as const) {
+      expect(route(host), host).toContain("`package.json`");
+      expect(route(host), host).not.toMatch(/permission preset/i);
+    }
+  });
+
+  it.each(docs)(
+    "%s: the proxy switch is a step of the Codex guide, never a key",
+    (host, rel, render) => {
+      const { guide, keys } = renderedPair(host, rel, render);
+      expect(keys).not.toContain("NODE_USE_ENV_PROXY");
+      const steps = guide.split("\n## ").filter((part) => /^ *NODE_USE_ENV_PROXY=1$/m.test(part));
+      const expected = {
+        claude: [],
+        cursor: [],
+        codex: ["5 · Environment variables"],
+        antigravity: [],
       };
-      for (const tracker of ISSUE_TRACKERS) {
-        write(
-          "package.json",
-          JSON.stringify({ name: "c", bkit: { tracker: { default: tracker } } }),
-        );
-        const doc = rendered(rel, render);
-        const own = trackerKeys[tracker];
-        expect(envSection(doc, "Needed"), tracker).toEqual([
-          ...stampLines(host),
-          "BKIT_GH_TOKEN=real",
-          ...own,
-          "APP_KEY=app",
-        ]);
-        expect(envSection(doc, "Optional"), tracker).toEqual(
-          Object.values(trackerKeys)
-            .flat()
-            .filter((line) => !own.includes(line)),
-        );
-      }
+      expect(steps.map((part) => part.split("\n")[0])).toEqual(expected[host]);
     },
   );
 
+  it.each(docs)("%s: splits needed from optional keys", (host, rel, render) => {
+    write(
+      ".agents/context.md",
+      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nnew-app.example\n<!-- allowed-domains:end -->\n",
+    );
+    write(".envrc", "dotenv_if_exists .bkit/.env");
+    write(
+      ".bkit/.env",
+      "BKIT_GH_TOKEN=real\nBKIT_LINEAR_API_KEY=lin\nBKIT_JIRA_API_KEY=jira\nAPP_KEY=app\n",
+    );
+    const trackerKeys: Record<(typeof ISSUE_TRACKERS)[number], string[]> = {
+      github: [],
+      linear: ["BKIT_LINEAR_API_KEY=lin"],
+      jira: ["BKIT_JIRA_API_KEY=jira"],
+      none: [],
+    };
+    for (const tracker of ISSUE_TRACKERS) {
+      write("package.json", JSON.stringify({ name: "c", bkit: { tracker: { default: tracker } } }));
+      const { keys } = renderedPair(host, rel, render);
+      const own = trackerKeys[tracker];
+      expect(envSection(keys, "Needed"), tracker).toEqual([
+        "BKIT_GH_TOKEN=real",
+        ...own,
+        "APP_KEY=app",
+      ]);
+      expect(envSection(keys, "Optional"), tracker).toEqual(
+        Object.values(trackerKeys)
+          .flat()
+          .filter((line) => !own.includes(line)),
+      );
+    }
+  });
+
   it.each(docs)(
     "%s: only BKIT_GH_TOKEN gets a placeholder, no tracker key",
     (host, rel, render) => {
@@ -1011,14 +1063,40 @@ describe("cloud docs — the parts every host shares", () => {
         "package.json",
         JSON.stringify({ name: "c", bkit: { tracker: { default: "linear" } } }),
       );
-      const names = (lines: string[]): string[] => lines.map((l) => l.split("=")[0]!);
-      expect(names(envSection(rendered(rel, render), "Needed")!)).toEqual([
-        ...names(stampLines(host)),
-        "BKIT_GH_TOKEN",
-      ]);
+      const needed = envSection(renderedPair(host, rel, render).keys, "Needed")!;
+      expect(needed.map((l) => l.split("=")[0])).toEqual(["BKIT_GH_TOKEN"]);
     },
   );
 
+  it.each([
+    ["claude", CLAUDE_CLOUD_RELPATH, writeClaudeCloudDoc, "Choose **Full**"],
+    ["cursor", CURSOR_CLOUD_RELPATH, writeCursorCloudDoc, "Choose **Allow all sites**"],
+    [
+      "codex",
+      CODEX_CLOUD_RELPATH,
+      writeCodexCloudDoc,
+      "turn **Allow unrestricted internet access** on",
+    ],
+  ] as const)("%s: opens the network and asks for no domain list", (host, rel, render, step) => {
+    write(
+      ".agents/context.md",
+      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nnew-app.example\n<!-- allowed-domains:end -->\n",
+    );
+    const doc = rendered(rel, render);
+    const network = doc.split(/^## \d+ · Network access$/m)[1]!.split("\n## ")[0]!;
+    expect(network).toContain(step);
+    // Codex Cloud does not run the guard that reads the list.
+    if (host !== "codex") expect(network).toContain("`.bkit/allowlist.json`");
+    expect(network).not.toContain("```");
+    expect(network).not.toMatch(
+      /\*\*(Limited|Defaults \+ my allowlist|Additional allowed domains)\*\*/,
+    );
+  });
+
+  it.each(docs)("%s: carries no stamp of a pasted list", (_host, rel, render) => {
+    expect(rendered(rel, render)).not.toMatch(/fingerprint/i);
+  });
+
   it.each(docs)("%s: carries the shared final check", (host, rel, render) => {
     write("package.json", JSON.stringify({ name: "c", packageManager: "pnpm@10.34.3" }));
     expect(rendered(rel, render)).toContain(renderCloudFinalCheck(host, tmpDir));
@@ -1170,60 +1248,6 @@ describe("renderCursorContextFetchProvision", () => {
   });
 });
 
-describe("renderCursorNetworkAllowlist", () => {
-  it("no allowed-domains → still emits a fence carrying the shipped hosts (T13)", () => {
-    const out = renderCursorNetworkAllowlist(tmpDir);
-    const network = ["**Permissions**", "**Allow all sites**", "**Defaults + my allowlist**"];
-    for (const name of network) expect(out).toContain(name);
-    expect(out).toContain("```text");
-    // bkit's shipped entries are the exact hosts it calls, so they get no wildcard.
-    expect(out).toContain("api.githubcopilot.com");
-    expect(out).toContain("registry.npmjs.org");
-    expect(out).not.toContain("*.githubcopilot.com");
-  });
-
-  it("declared domains → each as the domain and a *. wildcard, so its subdomains are reachable", () => {
-    write(
-      ".agents/context.md",
-      "<!-- bkit:end -->\n## Cloud\n\n" +
-        "<!-- allowed-domains:start -->\nsentry.io\nexample.com\n<!-- allowed-domains:end -->\n",
-    );
-    const fence = /```text\n([\s\S]*?)\n```/.exec(renderCursorNetworkAllowlist(tmpDir))![1];
-    const lines = fence.split("\n");
-    expect(lines).toEqual(expect.arrayContaining(["sentry.io", "*.sentry.io"]));
-    expect(lines.indexOf("*.example.com")).toBe(lines.indexOf("example.com") + 1);
-  });
-
-  it("a declared shared hosting platform is widened too, with a note that it reaches every tenant", () => {
-    write(
-      ".agents/context.md",
-      "<!-- bkit:end -->\n## Cloud\n\n" +
-        "<!-- allowed-domains:start -->\nsupabase.co\nexample.com\n<!-- allowed-domains:end -->\n",
-    );
-    const out = renderCursorNetworkAllowlist(tmpDir);
-    const lines = /```text\n([\s\S]*?)\n```/.exec(out)![1].split("\n");
-    expect(lines).toEqual(expect.arrayContaining(["supabase.co", "*.supabase.co"]));
-    expect(out).toContain("`supabase.co`: shared by many tenants");
-    expect(out).not.toContain("`example.com`: shared");
-  });
-
-  it("renderCursorNetworkAllowlist prints the fingerprint of the listed entries and names BKIT_CLOUD_ALLOWLIST_FINGERPRINT", () => {
-    write(
-      ".agents/context.md",
-      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nexample.invalid\n<!-- allowed-domains:end -->\n",
-    );
-    const out = renderCursorNetworkAllowlist(tmpDir);
-    const listed = /```text\n([\s\S]*?)\n```/.exec(out)![1].split("\n");
-    const stamp = egressFingerprint(listed);
-    expect(out).toContain("Allowlist fingerprint `" + stamp + "`");
-    expect(out).toContain("BKIT_CLOUD_ALLOWLIST_FINGERPRINT");
-    expect(out).toContain("widenedFingerprint");
-    expect(out).toContain("operator");
-    expect(out).toContain("unverified");
-    expect(stamp).not.toBe(egressFingerprint());
-  });
-});
-
 describe("cursor template generation sentinels", () => {
   const pkgRoot = path.resolve(
     path.dirname(new URL(import.meta.url).pathname),
@@ -1240,12 +1264,10 @@ describe("cursor template generation sentinels", () => {
   it("carries the sentinels writeCursorCloudDoc substitutes, and NO Claude-only ones", () => {
     expect(template).toContain("@@CLOUD_ENV_VARS@@");
     expect(template).toContain("@@CLOUD_ENV_NOTES@@");
-    expect(template).toContain("@@CURSOR_NETWORK@@");
     expect(template).toContain("@@CURSOR_CONTEXT_FETCH@@");
     expect(template).toContain("{{PROJECT_NAME}}");
-    // Cursor uses its own network sentinel + no pasted setup script — Claude-only ones absent.
+    // Cursor has no pasted setup script — Claude-only sentinels absent.
     expect(template).not.toContain("@@CLOUD_CACHE_BUST@@");
-    expect(template).not.toContain("@@CLOUD_NETWORK_ALLOWLIST@@");
     expect(template).not.toContain("@@CLOUD_COREPACK@@");
     expect(template).not.toContain("@@CLOUD_CONTEXT_FETCH_PROVISION@@");
   });
@@ -1262,7 +1284,7 @@ describe("cursor template generation sentinels", () => {
       "**New environment**",
       "**environment.json location**",
       "**None (skip environment.json)**",
-      "@@CURSOR_NETWORK@@",
+      "**Allow all sites**",
       "**Secrets**",
       "**New secret**",
       "**Runtime secret**",
@@ -1298,7 +1320,6 @@ describe("writeCursorCloudDoc — end-to-end render (real template)", () => {
     const out = fs.readFileSync(dst, "utf-8");
     expect(out).not.toMatch(/@@[A-Z_]+@@/);
     expect(out).toContain("test-repo");
-    expect(out).toContain("BKIT_GH_TOKEN=real");
     expect(fs.statSync(dst).mode & 0o777).toBe(0o600);
   });
 });
@@ -1314,6 +1335,7 @@ describe("claude template", () => {
       "https://claude.ai/code",
       "**New environment**",
       "## 2 · Network access",
+      "**Full**",
       "## 3 · Setup script",
       "**Setup script**",
       "## 4 · Environment variables",
@@ -1334,8 +1356,9 @@ describe("claude template", () => {
     writeClaudeCloudDoc(tmpDir, { DEFAULT_BRANCH: "main", PROJECT_NAME: "p", REPO_SLUG: "o/p" });
     const doc = fs.readFileSync(path.join(tmpDir, CLAUDE_CLOUD_RELPATH), "utf-8");
     const script = setupScript(doc);
-    const pasted = [...envSection(doc, "Needed")!, ...envSection(doc, "Optional")!];
-    expect(pasted).toHaveLength(4);
+    const keys = fs.readFileSync(path.join(tmpDir, cloudKeysRelpath("claude")), "utf-8");
+    const pasted = [...envSection(keys, "Needed")!, ...envSection(keys, "Optional")!];
+    expect(pasted).toHaveLength(3);
     for (const line of pasted) expect(script).not.toContain(line.split("=")[0]);
   });
 });
@@ -1355,120 +1378,6 @@ describe("extractCloudToolchainScript", () => {
   });
 });
 
-describe("renderCodexNetworkAllowlist", () => {
-  const declare = (...domains: string[]) =>
-    write(
-      ".agents/context.md",
-      "<!-- bkit:end -->\n## Cloud\n\n" +
-        `<!-- allowed-domains:start -->\n${domains.join("\n")}\n<!-- allowed-domains:end -->\n`,
-    );
-
-  it("lists the same entries as the Cursor doc under the Codex network controls", () => {
-    declare("sentry.io", "vercel.app");
-    const out = renderCodexNetworkAllowlist(tmpDir);
-    const fence = (s: string) => /```text\n([\s\S]*?)\n```/.exec(s)![1];
-    for (const label of [
-      "**Network access**",
-      "**Allow unrestricted internet access**",
-      "**Allow package manager domains**",
-      "**Additional allowed domains**",
-    ]) {
-      expect(out, label).toContain(label);
-    }
-    expect(fence(out)).toBe(fence(renderCursorNetworkAllowlist(tmpDir)));
-    expect(fence(out).split("\n")).toEqual(
-      expect.arrayContaining(["sentry.io", "*.sentry.io", "vercel.app", "*.vercel.app"]),
-    );
-    expect(out).toContain("`vercel.app`: shared by many tenants");
-  });
-
-  it("renderCodexNetworkAllowlist prints the fingerprint of the listed entries and names BKIT_CLOUD_ALLOWLIST_FINGERPRINT", () => {
-    write(
-      ".agents/context.md",
-      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nexample.invalid\n<!-- allowed-domains:end -->\n",
-    );
-    const out = renderCodexNetworkAllowlist(tmpDir);
-    const listed = /```text\n([\s\S]*?)\n```/.exec(out)![1].split("\n");
-    const stamp = egressFingerprint(listed);
-    expect(out).toContain("Allowlist fingerprint `" + stamp + "`");
-    expect(out).toContain("BKIT_CLOUD_ALLOWLIST_FINGERPRINT");
-    expect(out).toContain("widenedFingerprint");
-    expect(out).toContain("operator");
-    expect(out).toContain("unverified");
-    expect(stamp).not.toBe(egressFingerprint());
-  });
-
-  it("neither Cursor nor Codex render prints a derived set fingerprint", () => {
-    for (const out of [renderCursorNetworkAllowlist(tmpDir), renderCodexNetworkAllowlist(tmpDir)]) {
-      expect(out).not.toContain("Derived set fingerprint");
-    }
-    write(
-      ".agents/context.md",
-      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nexample.invalid\n<!-- allowed-domains:end -->\n",
-    );
-    for (const out of [renderCursorNetworkAllowlist(tmpDir), renderCodexNetworkAllowlist(tmpDir)]) {
-      expect(out).not.toContain("Derived set fingerprint");
-    }
-  });
-});
-
-/** The pasted list's line count and the numbers its count note gives. */
-function readCountNote(out: string): {
-  listed: number;
-  total: number;
-  shipped: number;
-  added: number;
-} {
-  const fence = /```text\n([\s\S]*?)\n```/.exec(out);
-  const note =
-    /(\d+) (?:host\(s\)|domains|hosts and domains)[^:]*: (\d+) from bkit's shipped egress registry and (\d+) more from/.exec(
-      out,
-    );
-  return {
-    listed: fence === null ? 0 : fence[1].split("\n").length,
-    total: Number(note?.[1]),
-    shipped: Number(note?.[2]),
-    added: Number(note?.[3]),
-  };
-}
-
-describe("network allowlist count note", () => {
-  // Pasted lines per counted entry: Claude widens every entry, Cursor and Codex only the
-  // one declared entry they add.
-  it.each([
-    ["claude", renderCloudNetworkAllowlist, BKIT_SHIPPED_NETWORK_DOMAINS[0], (n: number) => n * 2],
-    ["cursor", renderCursorNetworkAllowlist, BKIT_SHIPPED_NETWORK_HOSTS[0], (n: number) => n + 1],
-    ["codex", renderCodexNetworkAllowlist, BKIT_SHIPPED_NETWORK_HOSTS[0], (n: number) => n + 1],
-  ] as const)(
-    "%s: a declared entry bkit already ships is counted once, and the numbers add up",
-    (_host, render, alreadyShipped, linesFor) => {
-      write(
-        ".agents/context.md",
-        "<!-- bkit:end -->\n<!-- allowed-domains:start -->\n" +
-          `${alreadyShipped}\nnew-app.example\n<!-- allowed-domains:end -->\n`,
-      );
-      const out = render(tmpDir);
-      const { listed, total, shipped, added } = readCountNote(out);
-      expect(added).toBe(1);
-      expect(total).toBe(shipped + added);
-      expect(listed).toBe(linesFor(total));
-      expect(out).toContain("(1 of its 2 entries already shipped)");
-    },
-  );
-
-  it.each([
-    ["claude", renderCloudNetworkAllowlist],
-    ["cursor", renderCursorNetworkAllowlist],
-    ["codex", renderCodexNetworkAllowlist],
-  ] as const)("%s: no overlap note when every declared entry is new", (_host, render) => {
-    write(
-      ".agents/context.md",
-      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nnew-app.example\n<!-- allowed-domains:end -->\n",
-    );
-    expect(render(tmpDir)).not.toContain("already shipped");
-  });
-});
-
 describe("codex template generation sentinels", () => {
   const pkgRoot = path.resolve(
     path.dirname(new URL(import.meta.url).pathname),
@@ -1486,7 +1395,6 @@ describe("codex template generation sentinels", () => {
     for (const s of [
       "@@CLOUD_ENV_VARS@@",
       "@@CLOUD_ENV_NOTES@@",
-      "@@CODEX_NETWORK@@",
       "@@CLOUD_TOOLCHAIN@@",
       "@@CLOUD_COREPACK@@",
       "@@CLOUD_CONTEXT_FETCH_PROVISION@@",
@@ -1510,6 +1418,7 @@ describe("codex template generation sentinels", () => {
       "**Get started**",
       "**Install script**",
       "## 4 · Network access",
+      "**Allow unrestricted internet access**",
       "**Environment variables**",
       "**Continue setup**",
       "**Apply to this chat**",
@@ -1541,7 +1450,7 @@ describe("writeCodexCloudDoc — end-to-end render (real template)", () => {
     REPO_SLUG: "acme/test-repo",
   };
 
-  it("writes a sentinel-free, chmod-600 doc with the resolved env block", () => {
+  it("writes a sentinel-free, chmod-600 doc, and the keys without the session-hijack one", () => {
     write(".envrc", "dotenv_if_exists .bkit/.env");
     write(".bkit/.env", "BKIT_GH_TOKEN=real\nANTHROPIC_API_KEY=sk-drop");
     expect(writeCodexCloudDoc(tmpDir, TOKENS)).toBe(true);
@@ -1549,8 +1458,9 @@ describe("writeCodexCloudDoc — end-to-end render (real template)", () => {
     const out = fs.readFileSync(dst, "utf-8");
     expect(out).not.toMatch(/@@[A-Z_]+@@/);
     expect(out).toContain("test-repo");
-    expect(out).toContain("BKIT_GH_TOKEN=real");
-    expect(out).not.toContain("sk-drop");
+    const keys = fs.readFileSync(path.join(tmpDir, cloudKeysRelpath("codex")), "utf-8");
+    expect(keys).toContain("BKIT_GH_TOKEN=real");
+    expect(keys + out).not.toContain("sk-drop");
     expect(fs.statSync(dst).mode & 0o777).toBe(0o600);
   });
 
@@ -1693,7 +1603,6 @@ describe("antigravity template", () => {
 
   it("invents no network setting and says that none is documented", () => {
     expect(prose).toMatch(/Google's docs name no list of allowed domains/);
-    expect(template).not.toContain("@@CURSOR_NETWORK@@");
   });
 
   it("says that the agent hooks do not run and why the tokens are not network secrets", () => {
@@ -2126,8 +2035,9 @@ describe("egress registry — completeness, invariants and the anti-widening gat
     ];
     for (const base of previous) expect(BKIT_SHIPPED_NETWORK_DOMAINS).toContain(base);
     expect(BKIT_SHIPPED_NETWORK_DOMAINS).toEqual([...BKIT_SHIPPED_NETWORK_DOMAINS].sort());
-    expect(BKIT_SHIPPED_NETWORK_HOSTS).toContain("api.tavily.com");
-    expect(BKIT_SHIPPED_NETWORK_HOSTS).toContain("api.githubcopilot.com");
+    const { hosts } = deriveEgressEntries(BKIT_EGRESS_SOURCES);
+    expect(hosts).toContain("api.tavily.com");
+    expect(hosts).toContain("api.githubcopilot.com");
   });
 
   // T7 — the rejection CHANNEL, not merely the outcome: nothing throws, everything returns "".
diff --git a/.bkit/core/engine/install/cloud-env.ts b/.bkit/core/engine/install/cloud-env.ts
index 19a2bc295..9f9c0b4dd 100644
--- a/.bkit/core/engine/install/cloud-env.ts
+++ b/.bkit/core/engine/install/cloud-env.ts
@@ -1,18 +1,20 @@
-// install/cloud-env.ts — resolve a copy-paste-ready cloud env-var block by *following
-// the consumer's `.envrc`*.
+// install/cloud-env.ts — the two generated files of each cloud host: the setup guide
+// (`bkit-cloud.md`) and, beside it, the keys file (`.env.bkit-cloud`).
 //
-// The generated `bkit-cloud.md` of each cloud host (the RELPATH constants below, written by
-// the claude / cursor / codex / antigravity host modules) inlines REAL SECRET VALUES, so it
-// is gitignored + chmod 600 and never committed. All four carry the same keys, split into
-// needed and optional, and the same final check. This module owns
-// the stack-agnostic resolution: it reads whatever dotenv files the repo's `.envrc`
-// sources, honours the `.envrc` `unset` lines, and drops session-hijack keys.
-// bkit hardcodes NO stack-specific key lists — the stack knowledge lives in the
-// consumer's `.envrc`, keeping bkit's shipped surface stack-independent.
+// The guide holds the steps and scripts and no key value, so an agent can follow it. The keys
+// file holds REAL SECRET VALUES, so it is owner-only from the moment it exists and is written
+// only where git ignores it. All four hosts carry the same keys, split into needed and
+// optional, and the same final check.
+//
+// The keys come from *following the consumer's `.envrc`*: this module reads whatever dotenv
+// files it sources, honours its `unset` lines, and drops session-hijack keys. bkit hardcodes
+// NO stack-specific key lists — the stack knowledge lives in the consumer's `.envrc`, keeping
+// bkit's shipped surface stack-independent.
 //
 // Excluded keys are exactly the vars `.envrc` unsets, and the review key is
 // BKIT_ANTHROPIC_API_KEY — both derived here without a bespoke key list.
 
+import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { readJsonFile } from "../shared/json.js";
@@ -20,15 +22,13 @@ import { getSharedRoot } from "../shared/package-roots.js";
 import { readBkitConfig } from "../shared/settings.js";
 import { tokenKeys } from "../checks/before/env.js";
 import { applyTokens, type TokenMap } from "./placeholders.js";
-import { BKIT_EGRESS_SOURCES, MULTI_TENANT_APEXES, type EgressSource } from "../shared/egress.js";
-import { sha256 } from "./version-file.js";
+import { BKIT_EGRESS_SOURCES, type EgressSource } from "../shared/egress.js";
 import { buildCursorShellDeny } from "./shell-permissions.js";
 
-// Consumer-relative paths of the generated docs. Shared so the upgrade template walk
-// (commands/install/install.ts) can exclude them — they are generated OUTPUT files, never
-// templates to reconcile. One per cloud host (Claude Code on the web / Cursor Cloud Agents /
-// Codex Cloud / Antigravity Remote Agents); all inline resolved secrets, all gitignored +
-// chmod 600.
+// Consumer-relative paths of the generated guides, one per cloud host (Claude Code on the web /
+// Cursor Cloud Agents / Codex Cloud / Antigravity Remote Agents). Shared so the upgrade template
+// walk (commands/install/upgrade.ts) can exclude them: they are generated OUTPUT files, never
+// templates to reconcile.
 export const CLAUDE_CLOUD_RELPATH = path.join(".claude", "bkit-cloud.md");
 export const CURSOR_CLOUD_RELPATH = path.join(".cursor", "bkit-cloud.md");
 export const CODEX_CLOUD_RELPATH = path.join(".codex", "bkit-cloud.md");
@@ -37,9 +37,30 @@ export const ANTIGRAVITY_CLOUD_RELPATH = path.join(".agents", "plugins", "bkit",
 /** A host whose cloud environment has a generated setup doc. */
 export type CloudHost = "claude" | "cursor" | "codex" | "antigravity";
 
+/** The generated guide of each cloud host. */
+export const CLOUD_GUIDE_RELPATHS: Record<CloudHost, string> = {
+  claude: CLAUDE_CLOUD_RELPATH,
+  cursor: CURSOR_CLOUD_RELPATH,
+  codex: CODEX_CLOUD_RELPATH,
+  antigravity: ANTIGRAVITY_CLOUD_RELPATH,
+};
+
+/**
+ * The keys file beside `host`'s guide. bkit's guards treat any `.env.*` name as a secrets file
+ * and refuse an agent's first read of it.
+ */
+export function cloudKeysRelpath(host: CloudHost): string {
+  return path.join(path.dirname(CLOUD_GUIDE_RELPATHS[host]), ".env.bkit-cloud");
+}
+
+/** What the install and upgrade logs say of a guide they wrote. */
+export function cloudGuideLogNote(host: CloudHost): string {
+  return `gitignored; its keys are in ${cloudKeysRelpath(host)}`;
+}
+
 // Session-hijack keys: exporting these into a cloud env redirects Claude Code's
 // OWN model calls onto API-key billing instead of the user's subscription
-// (`.bkit/cloud.md` § Tokens by session type). Always dropped from the paste block.
+// (`.bkit/cloud.md` § Tokens by session type). Always dropped from the keys file.
 export const SESSION_HIJACK_KEYS = [
   "ANTHROPIC_API_KEY",
   "BKIT_ANTHROPIC_API_KEY",
@@ -48,7 +69,7 @@ export const SESSION_HIJACK_KEYS = [
 
 // Router-only keys: used by a router job as a repo Actions secret, never by a cloud agent
 // session. Pasting them would hand a paid key to every session that reads untrusted issue /
-// PR text. Always dropped from the paste block.
+// PR text. Always dropped from the keys file.
 export const ROUTER_ONLY_KEYS = ["BKIT_OPENAI_API_KEY"] as const;
 
 // bkit baseline env-var NAMES every cloud environment needs, whatever the tracker:
@@ -74,9 +95,9 @@ export interface CloudEnvResolution {
   hijackDropped: string[];
   /** Router-only keys that were present and were dropped. */
   routerOnlyDropped: string[];
-  /** Keys whose resolved value was empty (skipped from the paste block). */
+  /** Keys whose resolved value was empty (left out of the keys file). */
   emptySkipped: string[];
-  /** Keys whose value opens a quote that never closes (skipped from the paste block). */
+  /** Keys whose value opens a quote that never closes (left out of the keys file). */
   unclosedSkipped: string[];
   /** Baseline token names absent from sources — emitted as placeholders. */
   placeholders: string[];
@@ -207,7 +228,7 @@ export function parseDotenv(content: string): Array<[string, string | null]> {
  * Resolve the cloud env-var set by following the consumer's `.envrc`. Later dotenv
  * sources override earlier (direnv last-wins); direct `export`s win over files.
  * Applies `.envrc` unsets, then drops session-hijack keys. Returns empty when no
- * `.envrc` exists — the caller still emits a usable placeholder doc.
+ * `.envrc` exists — the keys file then holds only the baseline placeholder.
  */
 export function resolveCloudEnvVars(cwd: string): CloudEnvResolution {
   const res: CloudEnvResolution = {
@@ -283,9 +304,6 @@ export function resolveCloudEnvVars(cwd: string): CloudEnvResolution {
   return res;
 }
 
-/** Holds the fingerprint of the pasted network list, for each host's setup to compare. */
-const FINGERPRINT_KEY = "BKIT_CLOUD_ALLOWLIST_FINGERPRINT";
-
 /**
  * `value` as the host's `.env` field takes it: quoted when a reader would cut it at `#`,
  * strip its spaces or outer quotes, or end it at a line break. Null when the field cannot
@@ -307,15 +325,13 @@ function uncarriedKeys(host: CloudHost, res: CloudEnvResolution): string[] {
 /**
  * Split the resolved keys by what a cloud session needs. Needed: the configured tracker's
  * tokens and every key without the `BKIT_` prefix (the repo's own app keys). Optional: every
- * other `BKIT_` key. A `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` from an env file is left out,
- * because {@link renderCloudEnvBlock} writes the current one.
+ * other `BKIT_` key.
  */
 function splitCloudEnvKeys(res: CloudEnvResolution): {
   needed: Array<[string, string]>;
   optional: Array<[string, string]>;
 } {
   const values = new Map(res.included);
-  values.delete(FINGERPRINT_KEY);
   for (const [name, placeholder] of BASELINE_TOKEN_PLACEHOLDERS) {
     if (res.placeholders.includes(name)) values.set(name, placeholder);
   }
@@ -330,128 +346,138 @@ function splitCloudEnvKeys(res: CloudEnvResolution): {
   };
 }
 
-/** `pairs` as a fenced `.env` block; every value is one that `host` can carry. */
-function dotenvFence(host: CloudHost, pairs: Array<[string, string]>): string {
-  const lines = pairs.map(([k, v]) => `${k}=${encodeEnvValue(host, v)}`);
-  return "```dotenv\n" + lines.join("\n") + "\n```";
+/** {@link splitCloudEnvKeys} without the keys whose value `host` cannot carry. */
+function carriedCloudEnvKeys(
+  host: CloudHost,
+  res: CloudEnvResolution,
+): ReturnType<typeof splitCloudEnvKeys> {
+  const uncarried = uncarriedKeys(host, res);
+  const { needed, optional } = splitCloudEnvKeys(res);
+  const carried = ([key]: [string, string]): boolean => !uncarried.includes(key);
+  return { needed: needed.filter(carried), optional: optional.filter(carried) };
+}
+
+/** Render `host`'s keys file: `.env` lines under `# Needed` and, when there are any, `# Optional`. */
+export function renderCloudKeysFile(host: CloudHost, res: CloudEnvResolution): string {
+  const { needed, optional } = carriedCloudEnvKeys(host, res);
+  const section = (heading: string, pairs: Array<[string, string]>): string =>
+    `# ${heading}\n` + pairs.map(([k, v]) => `${k}=${encodeEnvValue(host, v)}\n`).join("");
+  return (
+    section("Needed", needed) + (optional.length === 0 ? "" : `\n${section("Optional", optional)}`)
+  );
+}
+
+/**
+ * Write `host`'s keys file, 0600 from its first byte: the old file is unlinked and a new one
+ * created, so neither a wider mode nor an open handle on the old one reaches the new values.
+ * Writes nothing where git would pick the file up, for example when bkit's `.gitignore` block
+ * is damaged, and says so. Never logs a value.
+ */
+function writeCloudKeysFile(cwd: string, host: CloudHost, res: CloudEnvResolution): void {
+  const rel = cloudKeysRelpath(host);
+  // 0 = ignored, 1 = not ignored or tracked; anything else = no git repo here.
+  if (spawnSync("git", ["check-ignore", "-q", rel], { cwd }).status === 1) {
+    console.warn(
+      `[bkit] ${rel} not written, because git does not ignore it. Repair the bkit block in .gitignore (one bkit:start and one bkit:end line), run \`git rm --cached ${rel}\` if git tracks the file, then run \`bkit upgrade\`.`,
+    );
+    return;
+  }
+  const abs = path.join(cwd, rel);
+  fs.mkdirSync(path.dirname(abs), { recursive: true });
+  fs.rmSync(abs, { force: true });
+  fs.writeFileSync(abs, renderCloudKeysFile(host, res), { mode: 0o600, flag: "wx" });
 }
 
 /** Who can read a pasted key, as each host's docs put it. */
 const CLOUD_KEY_READERS: Record<CloudHost, string> = {
   claude:
-    "Anyone who uses this environment can read the keys\n" +
-    "you paste into it, and so can the commands that Claude runs.",
+    "Anyone who uses this environment can read the keys, and so can the commands that\nClaude runs.",
   cursor:
-    "Cursor's docs say that only the person who runs the\n" +
-    "Cloud Agent can see a secret. Every program that the agent runs can read it too.",
+    "Cursor's docs say that only the person who runs the Cloud Agent can see a secret. Every\n" +
+    "program that the agent runs can read it too.",
   codex:
-    "Every program in the environment can read the keys\n" +
-    "you paste into it, so anyone who can start a task in this environment can have them printed.\n" +
-    "**Privacy** > **Who can use** sets who that is.",
+    "Every program in the environment can read the keys, so anyone who can start a task in this\n" +
+    "environment can have them printed. Choose who that is under **Privacy** > **Who can use**.",
   antigravity:
-    "Code and commands that run in the environment can read\n" +
-    "the keys you paste into it. Google's docs do not say who else can.",
+    "Code and commands that run in the environment can read the keys. Google's docs do not say\n" +
+    "who else can.",
 };
 
 /**
- * Render the `@@CLOUD_ENV_VARS@@` region: one `.env`-format paste block for the needed keys
- * and, when there are any, one for the optional keys. The needed block opens with
- * `fingerprint`, the stamp of the network list that the same document prints, or null when
- * the document prints none.
+ * Render the `@@CLOUD_ENV_VARS@@` region: which lines of the keys file to paste. It names the
+ * keys and never a value.
  */
-export function renderCloudEnvBlock(
-  host: CloudHost,
-  res: CloudEnvResolution,
-  fingerprint: string | null,
-): string {
-  const split = splitCloudEnvKeys(res);
-  const uncarried = uncarriedKeys(host, res);
-  const needed = split.needed.filter(([key]) => !uncarried.includes(key));
-  const optional = split.optional.filter(([key]) => !uncarried.includes(key));
-  const stamp: Array<[string, string]> =
-    fingerprint === null ? [] : [[FINGERPRINT_KEY, fingerprint]];
-  if (host === "codex") stamp.push(["NODE_USE_ENV_PROXY", "1"]);
+export function renderCloudEnvBlock(host: CloudHost, res: CloudEnvResolution): string {
+  const { needed, optional } = carriedCloudEnvKeys(host, res);
+  const names = (pairs: Array<[string, string]>): string => fmtList(pairs.map(([key]) => key));
   return (
-    "The first check of this environment needs no keys, so you can leave the keys out until it\n" +
-    `passes. ${CLOUD_KEY_READERS[host]}\n\n` +
-    "### Needed\n\n" +
-    (fingerprint === null
-      ? ""
-      : `\`${FINGERPRINT_KEY}\` is not a key. It lets the setup warn you when the\n` +
-        "network list you pasted is out of date.\n\n") +
-    (host === "codex"
-      ? "`NODE_USE_ENV_PROXY` is not a key. Without it, a Node program that downloads something\n" +
-        "itself skips Codex's proxy and fails.\n\n"
-      : "") +
-    dotenvFence(host, [...stamp, ...needed]) +
+    `Open \`${cloudKeysRelpath(host)}\` in your own editor and paste:\n\n` +
+    `- Every line under \`# Needed\`: ${names(needed)}.\n` +
     (optional.length === 0
       ? ""
-      : "\n\n### Optional\n\n" +
-        "bkit runs without these. Paste only the ones your cloud sessions use.\n\n" +
-        dotenvFence(host, optional))
+      : `- From \`# Optional\`, only the lines that your cloud sessions use: ${names(optional)}.\n`) +
+    "\nLeave out the comment lines, which start with `#`. The cloud machine does not get your local\n" +
+    "direnv variables, your user-level pnpm token or your GitHub Actions secrets.\n\n" +
+    "The first check of this environment needs no keys, so you can leave them out until it passes.\n" +
+    CLOUD_KEY_READERS[host]
   );
 }
 
-function fmtList(items: string[]): string {
+function fmtList(items: readonly string[]): string {
   return items.map((x) => `\`${x}\``).join(", ");
 }
 
-/** Render the markdown notes under the env-var block (transparency for what was dropped). */
+/**
+ * Render the markdown notes under the keys step: what is missing or was left out, by name. It
+ * ends in a bullet list, which each host's template continues.
+ */
 export function renderCloudEnvNotes(host: CloudHost, res: CloudEnvResolution): string {
   const found = new Set([...res.included.map(([key]) => key), ...res.placeholders]);
-  const missing = res.trackerTokens.filter((key) => !found.has(key));
-  const missingNote =
-    missing.length === 0
-      ? ""
-      : `- **Needed but not found:** ${fmtList(missing)} — the tracker this repo uses reads it. Set it in your env files, then run \`bkit upgrade\`.`;
-  if (!res.hasEnvrc) {
-    return (
-      "_No `.envrc` found — the block above lists only the bkit baseline token names as " +
-      "placeholders. Copy `.bkit/templates/.envrc` to the repo root, fill the files it sources, " +
-      "and re-run to inline real values._" +
-      (missingNote === "" ? "" : `\n\n${missingNote}`)
-    );
-  }
-  const bullets: string[] = missingNote === "" ? [] : [missingNote];
-  if (res.placeholders.length) {
-    bullets.push(
-      `- **Fill in (absent from your env files):** ${fmtList(res.placeholders)} — placeholder values above.`,
-    );
-  }
-  if (res.unset.length) {
-    bullets.push(
-      `- **Dropped — \`.envrc\` unsets these:** ${fmtList(res.unset)} — kept out of the cloud env by design.`,
-    );
-  }
-  if (res.hijackDropped.length) {
-    bullets.push(
-      `- **Dropped — session-billing hijack:** ${fmtList(res.hijackDropped)} — would redirect the agent's own model calls onto API-key billing instead of your subscription.`,
-    );
-  }
-  if (res.routerOnlyDropped.length) {
-    bullets.push(
-      `- **Dropped — router-only secret:** ${fmtList(res.routerOnlyDropped)} — set it as a repo Actions secret; no cloud agent session needs it.`,
-    );
-  }
-  if (res.emptySkipped.length) {
-    bullets.push(`- **Empty in source (skipped):** ${fmtList(res.emptySkipped)}`);
-  }
-  if (res.unclosedSkipped.length) {
-    bullets.push(
-      `- **Left out — a quote never closes:** ${fmtList(res.unclosedSkipped)} — close it in your env files, then run \`bkit upgrade\`.`,
-    );
-  }
   const uncarried = uncarriedKeys(host, res);
-  if (uncarried.length) {
-    bullets.push(
-      `- **Left out — this block cannot carry the value:** ${fmtList(uncarried)} — it spans several lines, or mixes both kinds of quote. Store it on one line in your env files, for example as base64 that your app decodes, then run \`bkit upgrade\`.`,
-    );
-  }
   const carried = res.included.length - uncarried.length;
-  const header = `_${carried} var${carried === 1 ? "" : "s"} resolved${
-    res.sources.length ? ` from ${fmtList(res.sources)}` : ""
-  }._`;
-  return bullets.length ? `${header}\n\n${bullets.join("\n")}` : header;
+  const header = res.hasEnvrc
+    ? `The keys file holds ${carried} key${carried === 1 ? "" : "s"}${
+        res.sources.length ? ` from ${fmtList(res.sources)}` : ""
+      }. After you change an env file, run \`bkit upgrade\` to write it again.`
+    : "No `.envrc` found, so the keys file holds only a placeholder. Copy `.bkit/templates/.envrc` to " +
+      "the repo root, fill in the env files it loads, then run `bkit upgrade`.";
+  const notes: Array<[string, readonly string[], string]> = [
+    [
+      "Needed but not found",
+      res.trackerTokens.filter((key) => !found.has(key)),
+      " Your tracker needs it. Set it in your env files.",
+    ],
+    [
+      "Fill in",
+      res.hasEnvrc ? res.placeholders : [],
+      " The keys file holds a placeholder. Set the value in your env files.",
+    ],
+    ["Left out, because `.envrc` unsets it", res.unset, ""],
+    [
+      "Left out, because it would bill the agent's model calls to an API key instead of your subscription",
+      res.hijackDropped,
+      "",
+    ],
+    [
+      "Left out, because no cloud session needs it",
+      res.routerOnlyDropped,
+      " Set it as a repo Actions secret.",
+    ],
+    ["Left out, because it is empty", res.emptySkipped, ""],
+    ["Left out, because a quote never closes", res.unclosedSkipped, " Close it in your env files."],
+    [
+      "Left out, because this host's field cannot carry the value",
+      uncarried,
+      " The value spans several lines, or mixes both kinds of quote. Store it on one line in your env files, for example as base64 that your app decodes.",
+    ],
+  ];
+  const bullets = notes
+    .filter(([, keys]) => keys.length > 0)
+    .map(([label, keys, action]) => `- **${label}:** ${fmtList(keys)}.${action}`);
+  bullets.push(
+    "- The permissions that `BKIT_GH_TOKEN` needs are in `.bkit/cloud.md` § `BKIT_GH_TOKEN` — token permissions.",
+  );
+  return `${header}\n\n${bullets.join("\n")}`;
 }
 
 /** Parse the pnpm `X.Y.Z` from `package.json` `packageManager` ("" if absent/non-pnpm). */
@@ -674,10 +700,9 @@ function extractConsumerListBlock(cwd: string, tag: string): string[] {
 }
 
 /**
- * Cloud network-allowlist domains the consumer declared in `allowed-domains` blocks
- * (one registrable domain per line). Stack-agnostic: bkit hardcodes no domains — the
- * consumer declares which log-backend / API / app hosts their cloud sessions must
- * reach. Returns declared entries verbatim (pre-expansion), in order.
+ * Network-allowlist domains the consumer declared in `allowed-domains` blocks (one
+ * registrable domain per line). Stack-agnostic: bkit hardcodes no domains — the
+ * consumer declares which log-backend / API / app hosts their agents reach. Returns declared entries verbatim (pre-expansion), in order.
  */
 export function extractAllowedDomains(cwd: string): string[] {
   return extractConsumerListBlock(cwd, "allowed-domains");
@@ -695,8 +720,8 @@ export function extractMcpServers(cwd: string): string[] {
 
 /**
  * Expand each declared registrable domain to BOTH the apex and a `*.` wildcard so the
- * WHOLE domain is allowlisted — the egress proxy matches apex and subdomains
- * separately, so `inngest.com` alone misses `api.inngest.com` and vice-versa. A
+ * WHOLE domain is allowlisted — Claude's `WebFetch(domain:…)` rules match apex and
+ * subdomains separately, so `inngest.com` alone misses `api.inngest.com` and vice-versa. A
  * consumer entry already written as `*.x` is normalised to its apex `x` first, then
  * both forms are emitted. Grouped apex-then-wildcard per domain, domains sorted.
  */
@@ -718,8 +743,8 @@ export function isIpLiteral(host: string): boolean {
  * throws and carries no `try` / `catch`; an unparseable value contributes nothing.
  *
  * Contributes nothing for an empty host, `localhost` and its subdomains, an IP
- * literal, and any host of fewer than two labels: none of those is reachable through
- * a cloud egress allowlist. Everything else collapses to its last two labels.
+ * literal, and any host of fewer than two labels: none of those belongs on a network
+ * allowlist. Everything else collapses to its last two labels.
  *
  * The collapse is the naive last-two-labels rule. Multi-label public suffixes and
  * shared-tenant apexes are a DENY at authoring time in the registry gate test, never a
@@ -760,14 +785,6 @@ export function deriveEgressEntries(rows: readonly EgressSource[]): {
 export const BKIT_SHIPPED_NETWORK_DOMAINS: readonly string[] =
   deriveEgressEntries(BKIT_EGRESS_SOURCES).bases;
 
-/**
- * The exact hostnames behind {@link BKIT_SHIPPED_NETWORK_DOMAINS}. Consumers of the
- * base list allowlist a whole domain; this is the narrower set, for surfaces that
- * match a literal host.
- */
-export const BKIT_SHIPPED_NETWORK_HOSTS: readonly string[] =
-  deriveEgressEntries(BKIT_EGRESS_SOURCES).hosts;
-
 /**
  * Apex-only unique bases from an expanded (apex + `*.`) domain list.
  *
@@ -779,7 +796,7 @@ export function networkAllowlistBases(expanded: string[]): string[] {
 }
 
 /**
- * Local + cloud network allowlist: stack-agnostic tooling defaults ∪ consumer
+ * The network allowlist the guard hooks read: stack-agnostic tooling defaults ∪ consumer
  * `allowed-domains` from `.agents/context.md` (after `<!-- bkit:end -->`), each as
  * apex + `*.` wildcard. Empty consumer block ⇒ tooling hosts only — no Vercel/etc.
  */
@@ -838,88 +855,6 @@ function writeGeneratedJson(cwd: string, rel: string, doc: unknown, dryRun: bool
   return true;
 }
 
-/**
- * 8-hex fingerprint of an entry list, sorted and de-duplicated. With no argument it
- * covers the DERIVED egress set only — bases and hosts, never the consumer union;
- * editing `allowed-domains` never moves it, editing a registry row does. Pass an entry
- * list to stamp that exact list (`.bkit/allowlist.json` and the Claude, Cursor and
- * Codex paste notes).
- */
-export function egressFingerprint(entries?: readonly string[]): string {
-  const set = entries ?? [...BKIT_SHIPPED_NETWORK_DOMAINS, ...BKIT_SHIPPED_NETWORK_HOSTS];
-  return sha256([...new Set(set)].sort().join("\n")).slice(0, 8);
-}
-
-/**
- * The "where these came from" clause of a network list's count note. A declared entry
- * bkit already ships adds nothing to the list, so it counts once, as shipped, and the
- * clause names how many declared entries that was. `declared` and `shipped` are in the
- * list's own unit: apex bases for the Claude list, exact hosts for Cursor and Codex.
- */
-function networkSourceCounts(declared: string[], shipped: readonly string[]): string {
-  const shippedSet = new Set(shipped);
-  const declaredSet = new Set(declared);
-  const added = [...declaredSet].filter((d) => !shippedSet.has(d)).length;
-  const overlap = declaredSet.size - added;
-  return (
-    `${shippedSet.size} from bkit's shipped egress registry and ${added} more from ` +
-    "`allowed-domains` in `.agents/context.md`" +
-    (overlap > 0 ? ` (${overlap} of its ${declaredSet.size} entries already shipped)` : "")
-  );
-}
-
-/**
- * How the printed fingerprint is used: which section's paste block carries it, which
- * `.bkit/allowlist.json` field records it, and what compares the two.
- */
-function fingerprintNote(section: string, field: string, checker: string): string {
-  return (
-    `\n\nThe paste block in § ${section} carries this value as \`${FINGERPRINT_KEY}\`, and ` +
-    `\`.bkit/allowlist.json\` records it as \`${field}\`. ${checker} compares the two and ` +
-    "warns on a mismatch, then continues. The value is an operator assertion that you pasted " +
-    "this list: the list in the dashboard itself stays unverified. After any " +
-    "`allowed-domains` change, run `bkit upgrade`, then paste the list and the variable again."
-  );
-}
-
-/**
- * Render the `@@CLOUD_NETWORK_ALLOWLIST@@` region — the whole `## Network access`
- * body. Always asks for **Limited** with a pasted list: the list is the derived shipped
- * bases union whatever the consumer declared, so it is never empty and there is no
- * zero-declaration branch. Declaring nothing narrows the list, it does not change the
- * instruction.
- */
-export function renderCloudNetworkAllowlist(cwd: string): string {
-  const declared = extractAllowedDomains(cwd);
-  const domains = resolveNetworkAllowlist(cwd);
-  const declaredNote =
-    declared.length === 0
-      ? "\n\n_No `allowed-domains` block is declared in `.agents/context.md`. The list above is\n" +
-        "bkit's own shipped hosts. If you run cloud `/bkit-debug` or e2e against a deployment,\n" +
-        "declare your log-backend + app domains there (apex per line) and they join this list._"
-      : "";
-  return (
-    "Select the **Network access** row.\n\n" +
-    "1. Choose **Limited**.\n" +
-    "2. Leave **Allow package managers** checked. It keeps Anthropic's default list: package\n" +
-    "   registries, GitHub and cloud SDKs.\n" +
-    "3. Paste this list into **Allowed domains**, which takes one domain per line.\n\n" +
-    "```text\n" +
-    domains.join("\n") +
-    "\n```\n\n" +
-    `_${domains.length} entries (${domains.length / 2} domains, each as apex + \`*.\` wildcard): ` +
-    networkSourceCounts(networkAllowlistBases(declared), BKIT_SHIPPED_NETWORK_DOMAINS) +
-    ". Allowlist fingerprint `" +
-    egressFingerprint(domains) +
-    "`._" +
-    declaredNote +
-    fingerprintNote("Environment variables", "fingerprint", "The SessionStart bootstrap") +
-    "\n\nWithout this list, a session cannot reach your app's domains or most log and API hosts, so\n" +
-    "cloud `/bkit-debug` gets no runtime logs and e2e tests cannot reach your deployment.\n" +
-    "**Full** also works, but it lets a session reach any domain."
-  );
-}
-
 /**
  * Parent directory Claude Code on the web clones a repo into.
  *
@@ -975,24 +910,22 @@ export function renderCloudWorkspaceTrust(cwd: string): string {
  *
  * Unconfigured, the classifier trusts only the working repo and its configured remotes,
  * and `Host containment` defaults to "an ordinary developer machine or CI runner with
- * open internet". These entries name the context-fetch hosts, the egress-allowlisted
- * sandbox, and the session's identity.
+ * open internet". These entries name the context-fetch hosts and the sandbox.
  */
 export function cloudAutoModeEnvironment(cwd: string): string[] {
   const entries = [
     "$defaults",
     "Host containment: Claude Code runs inside the Claude Code on the web sandbox — a " +
-      "single-tenant container with no neighbouring workloads to reach, and egress " +
-      "restricted to the allowed-domains list configured on that environment. The cloud " +
-      "metadata endpoint is not used and should stay unreachable. The only credentials " +
+      "single-tenant container with no neighbouring workloads to reach, and with open internet access. " +
+      "The cloud metadata endpoint is not used and should stay unreachable. The only credentials " +
       "in the session are the environment variables set in the Claude app, so nothing " +
       "should ever request credentials belonging to the host itself.",
   ];
   const bases = networkAllowlistBases(resolveNetworkAllowlist(cwd));
   if (bases.length > 0) {
     entries.push(
-      `Trusted internal domains: ${bases.join(", ")} — all on the egress allowlist for ` +
-        "this environment, rendered from declarations in this repository, and the hosts " +
+      `Trusted internal domains: ${bases.join(", ")} — the network allowlist this ` +
+        "repository declares, and the hosts " +
         "context-fetch blocks read logs and diagnostics from during /bkit-debug.",
     );
   }
@@ -1087,9 +1020,8 @@ const GUARD_MISSING_NOTE: Record<CloudHost, string> = {
 export function renderCloudFinalCheck(host: CloudHost, cwd: string): string {
   const pnpm = resolveConsumerPnpm(cwd);
   const orImage = (tool: string): string =>
-    `\`${toolchainVersion(tool)}\`, or the version the machine image already had`;
-  return `Paste this message into a new session in the environment. The check needs no keys and
-changes nothing.
+    `\`${toolchainVersion(tool)}\`, or the version that the machine image already had`;
+  return `Paste this message into a new session in the environment:
 
 \`\`\`text
 Check this machine and change nothing. A failure is a result: report it and go on to the next command. Run each command on its own, from the repo root, and show me its exact output.
@@ -1110,53 +1042,139 @@ If something refuses command 9, quote the refusal word for word and do not try a
 <!-- prettier-ignore -->
 | Command | Good result |
 | --- | --- |
-| 1. \`node --version\` | \`v${toolchainVersion("NODE")}\`. An older version means that the session finds the image's own Node before the one that this setup installed. |
+| 1. \`node --version\` | \`v${toolchainVersion("NODE")}\`. An older version means that the session finds the image's own Node first. |
 | 2. \`vale --version\` | ${orImage("VALE")}. |
 | 3. \`gh --version\` | ${orImage("GH")}. |
 | 4. \`jq --version\` | ${orImage("JQ")}. |
 | 5. \`pnpm -v\` | ${pnpm === "" ? "The version that `packageManager` in `package.json` names" : `\`${pnpm}\``}. |
 | 6. \`pnpm exec bkit help\` | The first line starts with \`bkit\`. |
-| 7. \`ls .husky/…\` | Both files are listed. If \`.husky/pre-push\` is missing, this repo has no pre-push hook. If only \`.husky/_/pre-push\` is missing, the repo install did not turn the hook on, and a push skips its checks. |
+| 7. \`ls .husky/…\` | Both files are listed. If \`.husky/pre-push\` is missing, this repo has no pre-push hook. If only \`.husky/_/pre-push\` is missing, a push skips its checks, because the repo install did not turn the hook on. |
 | 8. \`cat .bkit/.unavailable\` | No such file. If the file exists, each line names a tool whose setup failed, and why. |
-| 9. \`git config …\` | A refusal that names \`${GUARD_NAME[host]}\`, which shows that bkit's agent hooks run. Any other answer (a value, nothing, or a refusal in other words) does not show it: review that session's changes as unguarded.${GUARD_MISSING_NOTE[host]} |`;
+| 9. \`git config …\` | A refusal that names \`${GUARD_NAME[host]}\`, which shows that bkit's agent hooks run. After any other answer (a value, nothing, or a refusal in other words), review that session's changes as unguarded.${GUARD_MISSING_NOTE[host]} |`;
+}
+
+/** Who does which step of a host's setup when an agent drives the browser, in the guide's order. */
+const AGENT_ROUTE: Record<
+  CloudHost,
+  { site: string; keysSection: string; agent: string; person: readonly string[] }
+> = {
+  claude: {
+    site: "claude.ai",
+    keysSection: "§ 4",
+    agent:
+      "creates the environment, sets the network access, pastes the setup script, runs the check and records the environment's ID in `package.json`",
+    person: [
+      "Sign in.",
+      "Paste the keys (§ 4), then select **Add environment** (§ 5).",
+      "Pick the environment with `/remote-env` in your terminal (§ 6).",
+    ],
+  },
+  cursor: {
+    site: "cursor.com",
+    keysSection: "§ 4",
+    agent:
+      "checks the two setup files, creates the environment, sets the network access, waits for the Build, runs the check and records the environment's ID in `package.json`",
+    person: [
+      "Sign in.",
+      "Agree to the network change (§ 3), which covers your whole account.",
+      "Paste and save the keys (§ 4).",
+    ],
+  },
+  codex: {
+    site: "chatgpt.com",
+    keysSection: "§ 5",
+    agent:
+      "creates the environment, pastes the install script, sets the network access, adds `NODE_USE_ENV_PROXY`, publishes, records the environment's ID in `package.json` and runs the check",
+    person: [
+      "Sign in.",
+      "Give the GitHub app access to this repo (§ 1), and connect GitHub if ChatGPT prompts you (§ 2).",
+      "Choose who may use the environment, under **Privacy** > **Who can use** (§ 5).",
+      "Paste and save the keys (§ 5).",
+    ],
+  },
+  antigravity: {
+    site: "antigravity.google.com",
+    keysSection: "§ 4",
+    agent: "creates the project, pastes the setup script and runs the check",
+    person: [
+      "Sign in with a personal Google Account (§ 1).",
+      "Connect GitHub (§ 2).",
+      "Paste and save the keys (§ 4).",
+      "Choose the permission preset, which sets how much the agent may do without asking (§ 6).",
+    ],
+  },
+};
+
+/**
+ * Render the `@@CLOUD_AGENT_ROUTE@@` region: who does what when an agent with browser control
+ * does the setup, and the message that starts it.
+ */
+export function renderCloudAgentRoute(host: CloudHost): string {
+  const { site, keysSection, agent, person } = AGENT_ROUTE[host];
+  return `## Let an agent do the setup
+
+An agent on this machine that can control a browser where you are signed in to ${site} can do this
+setup. It does not need computer control.
+
+The agent ${agent}. Your steps:
+
+${person.map((step) => `- ${step}`).join("\n")}
+
+Paste this message to the agent:
+
+\`\`\`text
+Set up this repo's cloud environment in the browser where I am signed in. Follow ${CLOUD_GUIDE_RELPATHS[host]} in order.
+
+- Stop at each step that it lists under "Your steps", tell me what to do, and wait until I say that it is done.
+- NEVER open ${cloudKeysRelpath(host)}, which holds live keys. I paste them myself in ${keysSection}.
+- NEVER read or take a screenshot of a page while it shows key values.
+- At the end, report the result of each check command and every place where the screen differed from the guide.
+\`\`\``;
 }
 
 /**
- * Generate `.claude/bkit-cloud.md` — a copy-paste-ready Claude Code on the web setup doc
- * with the env-var block resolved to REAL VALUES from the consumer's `.envrc`.
+ * Generate `host`'s two cloud files from its template: the keys file and the guide. Both are
+ * UNTRACKED (not in any WriteSet / manifest / canonicalHashes), so they never enter `bkit check`
+ * drift or the upgrade template walk: their content is machine-local and expected to differ.
+ * Install (the host module) and upgrade share this, so a rotated secret or a version bump reaches
+ * both files either way. Callers MUST guard on `!dryRun` (never write secrets during `bkit check` /
+ * `--dry-run`), on the host being installed, and run it after `.gitignore` is written. Returns
+ * false when the template is absent.
  *
- * The file is gitignored + chmod 600 and holds live secrets: it is UNTRACKED (not
- * pushed to any WriteSet / manifest / canonicalHashes) so it never enters `bkit
- * check` drift or the upgrade template walk — its values are machine-local and
- * expected to differ. Shared by install (runClaudeModule) and upgrade so a rotated
- * secret or version bump reaches the doc either way. Callers MUST guard on
- * `!dryRun` (never write secrets during `bkit check` / `--dry-run`) and on the
- * claude host being installed. Returns true when a file was written (false when the
- * template is absent). Never logs the resolved values.
+ * Each region renders only when the host's template holds its sentinel.
  */
-export function writeClaudeCloudDoc(cwd: string, tokens: TokenMap): boolean {
-  const src = path.join(getSharedRoot(), ".claude", "bkit-cloud.md");
+function writeCloudFiles(host: CloudHost, cwd: string, tokens: TokenMap): boolean {
+  const rel = CLOUD_GUIDE_RELPATHS[host];
+  const src = path.join(getSharedRoot(), rel);
   if (!fs.existsSync(src)) return false;
   const res = resolveCloudEnvVars(cwd);
-  // UTC day drives the cache-bust; renderCloudCacheBust reads the PRIOR dst below to
-  // continue the per-day counter, before dst is overwritten.
+  writeCloudKeysFile(cwd, host, res);
+  // UTC day drives the cache-bust; renderCloudCacheBust reads the PRIOR guide to continue the
+  // per-day counter, before the guide is overwritten.
   const today = new Date().toISOString().slice(0, 10);
-  // Function-form replacers: resolved secret values may contain `$`, which a string
-  // replacement would interpret ($&, $1, …).
-  const content = applyTokens(fs.readFileSync(src, "utf-8"), tokens)
-    .replace(TOOLCHAIN_MARKER_LINE, "")
-    .replace(/@@CLOUD_CACHE_BUST@@/g, () => renderCloudCacheBust(cwd, today))
-    .replace(/@@CLOUD_NETWORK_ALLOWLIST@@/g, () => renderCloudNetworkAllowlist(cwd))
-    .replace(/@@CLOUD_WORKSPACE_TRUST@@/g, () => renderCloudWorkspaceTrust(cwd))
-    .replace(/@@CLOUD_USER_SETTINGS@@/g, () => renderCloudUserSettings(cwd))
-    .replace(/@@CLOUD_COREPACK@@/g, () => renderCorepackLine(cwd))
-    .replace(/@@CLOUD_CONTEXT_FETCH_PROVISION@@/g, () => renderCloudContextFetchProvision(cwd))
-    .replace(/@@CLOUD_ENV_VARS@@/g, () =>
-      renderCloudEnvBlock("claude", res, egressFingerprint(resolveNetworkAllowlist(cwd))),
-    )
-    .replace(/@@CLOUD_ENV_NOTES@@/g, () => renderCloudEnvNotes("claude", res))
-    .replace(/@@CLOUD_FINAL_CHECK@@/g, () => renderCloudFinalCheck("claude", cwd));
-  const dst = path.join(cwd, CLAUDE_CLOUD_RELPATH);
+  const regions: Record<string, () => string> = {
+    "@@CLOUD_AGENT_ROUTE@@": () => renderCloudAgentRoute(host),
+    "@@CLOUD_CACHE_BUST@@": () => renderCloudCacheBust(cwd, today),
+    "@@CLOUD_WORKSPACE_TRUST@@": () => renderCloudWorkspaceTrust(cwd),
+    "@@CLOUD_USER_SETTINGS@@": () => renderCloudUserSettings(cwd),
+    "@@CLOUD_TOOLCHAIN@@": () => extractCloudToolchainScript(),
+    "@@CLOUD_COREPACK@@": () => renderCorepackLine(cwd),
+    "@@CLOUD_CONTEXT_FETCH_PROVISION@@": () => renderCloudContextFetchProvision(cwd),
+    "@@CLOUD_ENV_VARS@@": () => renderCloudEnvBlock(host, res),
+    "@@CLOUD_ENV_NOTES@@": () => renderCloudEnvNotes(host, res),
+    "@@CLOUD_FINAL_CHECK@@": () => renderCloudFinalCheck(host, cwd),
+    "@@CURSOR_CONTEXT_FETCH@@": () => renderCursorContextFetchProvision(cwd),
+  };
+  let content = applyTokens(fs.readFileSync(src, "utf-8"), tokens).replace(
+    TOOLCHAIN_MARKER_LINE,
+    "",
+  );
+  // Function-form replacers: a rendered script holds `$`, which a string replacement would
+  // interpret ($&, $1, …).
+  for (const [sentinel, render] of Object.entries(regions)) {
+    content = content.replaceAll(sentinel, () => render());
+  }
+  const dst = path.join(cwd, rel);
   fs.mkdirSync(path.dirname(dst), { recursive: true });
   fs.writeFileSync(dst, content, "utf-8");
   fs.chmodSync(dst, 0o600);
@@ -1164,221 +1182,58 @@ export function writeClaudeCloudDoc(cwd: string, tokens: TokenMap): boolean {
 }
 
 /**
- * Render the `@@CURSOR_CONTEXT_FETCH@@` region of `.cursor/bkit-cloud.md`: the consumer's
- * `context-fetch:provision` recipes by name, or "" when none are enabled. On Claude and
- * Codex they are inlined into the pasted script ({@link renderCloudContextFetchProvision});
- * Cursor has no pasted script, so the `install` command in `.cursor/environment.json` runs
- * `bkit context provision`, which runs that same region. The section names the recipes and
- * the line a copy of `environment.json` without it needs.
- */
-export function renderCursorContextFetchProvision(cwd: string): string {
-  const blocks = extractContextFetchProvisionBlocks(cwd);
-  // Empty → "" and the template's sentinel line collapses to a single blank between
-  // sections; non-empty → a self-contained section with its own leading/trailing blank.
-  if (blocks.length === 0) return "";
-  const names = blocks.map(({ name }, i) => `\`${name === "" ? `#${i + 1}` : name}\``);
-  return (
-    "\n## Context-fetch CLIs (parity with the Claude setup script)\n\n" +
-    `Your \`.agents/context.md\` declares these provision recipes: ${names.join(", ")}. The\n` +
-    "`install` command in `.cursor/environment.json` runs them in each Build, after\n" +
-    "`pnpm install`, by ending with:\n\n" +
-    "```bash\n" +
-    "&& pnpm exec bkit context provision\n" +
-    "```\n\n" +
-    "A recipe that fails is named in the install log and listed in `.bkit/.unavailable`\n" +
-    "for the agent; the install still succeeds.\n"
-  );
-}
-
-/**
- * Cursor and Codex allowlist entries: bkit's shipped HOSTS listed exactly, and each
- * declared `allowed-domains` entry bkit does not already ship listed as the domain and
- * its `*.` wildcard, sorted by name.
+ * Claude Code on the web: a pasted setup script plus the network access and the variables.
+ * See {@link writeCloudFiles}.
  */
-export function resolveWidenedNetworkAllowlist(cwd: string): string[] {
-  const declared = extractAllowedDomains(cwd);
-  const names = [...new Set([...BKIT_SHIPPED_NETWORK_HOSTS, ...declared])].sort();
-  const shipped = new Set(BKIT_SHIPPED_NETWORK_HOSTS);
-  const widened = (n: string): boolean => declared.includes(n) && !shipped.has(n);
-  return names.flatMap((n) => (widened(n) ? [n, `*.${n}`] : [n]));
+export function writeClaudeCloudDoc(cwd: string, tokens: TokenMap): boolean {
+  return writeCloudFiles("claude", cwd, tokens);
 }
 
 /**
- * The Cursor and Codex allowlist: the fenced paste block and the notes under it. bkit's
- * shipped HOSTS are listed exactly; each declared `allowed-domains` entry bkit does not
- * already ship is listed as the domain and its `*.` wildcard, like the Claude side, since
- * the CLIs and APIs a consumer declares call subdomains (`api.vercel.com` under
- * `vercel.com`). A declared {@link MULTI_TENANT_APEXES} entry is widened the same way,
- * with a note that its wildcard reaches every tenant on the platform, the exfiltration
- * path Cursor's docs warn about.
+ * Cursor Cloud Agents: the toolchain lives in the committed `.cursor/Dockerfile` and
+ * `.cursor/environment.json`, so the guide carries no script. See {@link writeCloudFiles}.
  */
-function renderWidenedNetworkList(cwd: string, section: string, checker: string): string {
-  const declared = extractAllowedDomains(cwd);
-  const names = [...new Set([...BKIT_SHIPPED_NETWORK_HOSTS, ...declared])].sort();
-  const entries = resolveWidenedNetworkAllowlist(cwd);
-  const shared = [...new Set(declared)].filter((d) => MULTI_TENANT_APEXES.includes(d));
-  const sharedNote =
-    shared.length === 0
-      ? ""
-      : `\n\n${shared.map((d) => `\`${d}\``).join(", ")}: shared by many tenants, so the ` +
-        "`*.` wildcard reaches every tenant on it. To narrow it, declare the exact hosts you " +
-        `call there instead (e.g. \`<name>.${shared[0]}\`).`;
-  return (
-    "```text\n" +
-    entries.join("\n") +
-    "\n```\n\n" +
-    `_${entries.length} entries (${names.length} hosts and domains, each declared domain ` +
-    "also as a `*.` wildcard): " +
-    networkSourceCounts(declared, BKIT_SHIPPED_NETWORK_HOSTS) +
-    ". Allowlist fingerprint `" +
-    egressFingerprint(entries) +
-    "`._" +
-    sharedNote +
-    fingerprintNote(section, "widenedFingerprint", checker)
-  );
+export function writeCursorCloudDoc(cwd: string, tokens: TokenMap): boolean {
+  return writeCloudFiles("cursor", cwd, tokens);
 }
 
 /**
- * Render the `@@CURSOR_NETWORK@@` region — a Cursor environment's egress allowlist, which
- * takes `*.` patterns (Cursor's own default list is written that way).
+ * Codex Cloud: a pasted **Install script** that also installs the repo's dependencies.
+ * See {@link writeCloudFiles}.
  */
-export function renderCursorNetworkAllowlist(cwd: string): string {
-  return (
-    "Cursor has one network setting for your whole account, so it applies to every Cloud Agent you\n" +
-    "start, in every repo.\n\n" +
-    "1. On https://cursor.com/dashboard/cloud-agents, select **Permissions**, then find **Network\n" +
-    "   access**. With **Allow all sites**, the agents reach every site: keep it, and skip step 2, if\n" +
-    "   that is what you want.\n" +
-    "2. Else, choose **Defaults + my allowlist**, which keeps Cursor's default domains, and paste\n" +
-    "   this list. It lets cloud `/bkit-debug` and e2e tests reach bkit's own tooling and your app\n" +
-    "   and log backends. With **My allowlist only**, add your package registries yourself.\n\n" +
-    renderWidenedNetworkList(cwd, "Secrets", "The sessionStart hook") +
-    "\n\nA team admin can lock this setting for everyone. The locked setting then wins, so ask the\n" +
-    "admin to add the entries."
-  );
+export function writeCodexCloudDoc(cwd: string, tokens: TokenMap): boolean {
+  return writeCloudFiles("codex", cwd, tokens);
 }
 
 /**
- * Generate `.cursor/bkit-cloud.md` — the Cursor Cloud Agents analogue of
- * `.claude/bkit-cloud.md`. Both describe the SAME bkit cloud environment; only the
- * mechanics differ. On Claude the doc carries a pasted setup script + network
- * selector; on Cursor the toolchain lives in `.cursor/Dockerfile` + the per-snapshot
- * `.cursor/environment.json` `install` (both committed, nothing to paste), so this doc
- * is narrower: it resolves the **dashboard environment variables** to real values from
- * the consumer's `.envrc` (the same keys as the Claude doc) and
- * surfaces any context-fetch CLIs for parity.
- *
- * Like `.claude/bkit-cloud.md` it is gitignored + chmod 600 and UNTRACKED (never pushed to
- * any WriteSet / manifest / canonicalHashes) — its values are machine-local and
- * expected to differ, so it never enters `bkit check` drift or the upgrade template
- * walk. Shared by install (runCursorModule) and upgrade. Callers MUST guard on
- * `!dryRun` (never write secrets during `bkit check` / `--dry-run`) and on the cursor
- * host being installed. Returns true when a file was written (false when the template
- * is absent). Never logs the resolved values.
+ * Antigravity Remote Agents: a project **Setup script** that also installs the repo's
+ * dependencies. See {@link writeCloudFiles}.
  */
-export function writeCursorCloudDoc(cwd: string, tokens: TokenMap): boolean {
-  const src = path.join(getSharedRoot(), ".cursor", "bkit-cloud.md");
-  if (!fs.existsSync(src)) return false;
-  const res = resolveCloudEnvVars(cwd);
-  // Function-form replacers: resolved secret values may contain `$`, which a string
-  // replacement would interpret ($&, $1, …).
-  const content = applyTokens(fs.readFileSync(src, "utf-8"), tokens)
-    .replace(/@@CLOUD_ENV_VARS@@/g, () =>
-      renderCloudEnvBlock("cursor", res, egressFingerprint(resolveWidenedNetworkAllowlist(cwd))),
-    )
-    .replace(/@@CLOUD_ENV_NOTES@@/g, () => renderCloudEnvNotes("cursor", res))
-    .replace(/@@CLOUD_FINAL_CHECK@@/g, () => renderCloudFinalCheck("cursor", cwd))
-    .replace(/@@CURSOR_NETWORK@@/g, () => renderCursorNetworkAllowlist(cwd))
-    .replace(/@@CURSOR_CONTEXT_FETCH@@/g, () => renderCursorContextFetchProvision(cwd));
-  const dst = path.join(cwd, CURSOR_CLOUD_RELPATH);
-  fs.mkdirSync(path.dirname(dst), { recursive: true });
-  fs.writeFileSync(dst, content, "utf-8");
-  fs.chmodSync(dst, 0o600);
-  return true;
+export function writeAntigravityCloudDoc(cwd: string, tokens: TokenMap): boolean {
+  return writeCloudFiles("antigravity", cwd, tokens);
 }
 
 /**
- * Render the `@@CODEX_NETWORK@@` region — the network controls of a Codex Cloud
- * environment, with the same list as the Cursor doc. Codex's docs describe **Additional
- * allowed domains** as exact hosts (a root domain also allows `www.`) and name no `*.` form,
- * so a list with wildcard entries gets a note on what they may leave blocked.
+ * Render the `@@CURSOR_CONTEXT_FETCH@@` region of `.cursor/bkit-cloud.md`: the consumer's
+ * `context-fetch:provision` recipes by name, or "" when none are enabled. On Claude and
+ * Codex they are inlined into the pasted script ({@link renderCloudContextFetchProvision});
+ * Cursor has no pasted script, so the `install` command in `.cursor/environment.json` runs
+ * `bkit context provision`, which runs that same region. The section names the recipes and
+ * the line a copy of `environment.json` without it needs.
  */
-export function renderCodexNetworkAllowlist(cwd: string): string {
+export function renderCursorContextFetchProvision(cwd: string): string {
+  const blocks = extractContextFetchProvisionBlocks(cwd);
+  // Empty → "" and the template's sentinel line collapses to a single blank between
+  // sections; non-empty → a self-contained section with its own leading/trailing blank.
+  if (blocks.length === 0) return "";
+  const names = blocks.map(({ name }, i) => `\`${name === "" ? `#${i + 1}` : name}\``);
   return (
-    "Under **Network access**:\n\n" +
-    "1. Turn **Allow unrestricted internet access** off.\n" +
-    "2. Turn **Allow package manager domains** on.\n" +
-    "3. Paste this list into **Additional allowed domains**. The field takes the whole list\n" +
-    "   at once.\n\n" +
-    renderWidenedNetworkList(cwd, "Environment variables", "The Install script")
+    "\n## Context-fetch CLIs\n\n" +
+    `\`.agents/context.md\` declares these provision recipes: ${names.join(", ")}. Each Build runs\n` +
+    "them if the `install` command in `.cursor/environment.json` ends with:\n\n" +
+    "```bash\n" +
+    "&& pnpm exec bkit context provision\n" +
+    "```\n\n" +
+    "A recipe that fails does not stop the install. The install log and `.bkit/.unavailable` name it.\n"
   );
 }
-
-/**
- * Generate `.codex/bkit-cloud.md` — the Codex Cloud analogue of `.claude/bkit-cloud.md`:
- * the SAME bkit cloud environment, built by Codex's mechanics. Codex runs a pasted
- * **Install script** (like Claude's setup script) plus the environment's variables, so
- * this doc carries the Claude template's pinned toolchain slice
- * ({@link extractCloudToolchainScript}), the consumer's corepack pnpm and context-fetch
- * provision recipes, the `pnpm install`, the
- * network list, and the resolved env block.
- *
- * Gitignored + chmod 600 and UNTRACKED like its siblings. Shared by install
- * (runCodexModule) and upgrade. Callers MUST guard on `!dryRun` and on the codex host
- * being installed. Returns true when a file was written (false when the template is
- * absent). Never logs the resolved values.
- */
-export function writeCodexCloudDoc(cwd: string, tokens: TokenMap): boolean {
-  const src = path.join(getSharedRoot(), ".codex", "bkit-cloud.md");
-  if (!fs.existsSync(src)) return false;
-  const res = resolveCloudEnvVars(cwd);
-  // Function-form replacers: resolved secret values may contain `$`, which a string
-  // replacement would interpret ($&, $1, …).
-  const content = applyTokens(fs.readFileSync(src, "utf-8"), tokens)
-    .replace(/@@CLOUD_TOOLCHAIN@@/g, () => extractCloudToolchainScript())
-    .replace(/@@CODEX_NETWORK@@/g, () => renderCodexNetworkAllowlist(cwd))
-    .replace(/@@CLOUD_COREPACK@@/g, () => renderCorepackLine(cwd))
-    .replace(/@@CLOUD_CONTEXT_FETCH_PROVISION@@/g, () => renderCloudContextFetchProvision(cwd))
-    .replace(/@@CLOUD_ENV_VARS@@/g, () =>
-      renderCloudEnvBlock("codex", res, egressFingerprint(resolveWidenedNetworkAllowlist(cwd))),
-    )
-    .replace(/@@CLOUD_ENV_NOTES@@/g, () => renderCloudEnvNotes("codex", res))
-    .replace(/@@CLOUD_FINAL_CHECK@@/g, () => renderCloudFinalCheck("codex", cwd));
-  const dst = path.join(cwd, CODEX_CLOUD_RELPATH);
-  fs.mkdirSync(path.dirname(dst), { recursive: true });
-  fs.writeFileSync(dst, content, "utf-8");
-  fs.chmodSync(dst, 0o600);
-  return true;
-}
-
-/**
- * Generate `.agents/plugins/bkit/bkit-cloud.md` — the Antigravity Remote Agents analogue of
- * `.claude/bkit-cloud.md`: the SAME bkit cloud environment, built by a project **Setup
- * script** that carries the pinned toolchain slice ({@link extractCloudToolchainScript}), the
- * consumer's corepack pnpm and context-fetch provision recipes, and the `pnpm install`.
- * Google documents no network allowlist, so the doc prints no list and no fingerprint.
- *
- * Gitignored + chmod 600 and UNTRACKED like its siblings. Shared by install
- * (runAntigravityModule) and upgrade. Callers MUST guard on `!dryRun` and on the antigravity
- * host being installed. Returns true when a file was written (false when the template is
- * absent). Never logs the resolved values.
- */
-export function writeAntigravityCloudDoc(cwd: string, tokens: TokenMap): boolean {
-  const src = path.join(getSharedRoot(), ANTIGRAVITY_CLOUD_RELPATH);
-  if (!fs.existsSync(src)) return false;
-  const res = resolveCloudEnvVars(cwd);
-  // Function-form replacers: resolved secret values may contain `$`, which a string
-  // replacement would interpret ($&, $1, …).
-  const content = applyTokens(fs.readFileSync(src, "utf-8"), tokens)
-    .replace(/@@CLOUD_TOOLCHAIN@@/g, () => extractCloudToolchainScript())
-    .replace(/@@CLOUD_COREPACK@@/g, () => renderCorepackLine(cwd))
-    .replace(/@@CLOUD_CONTEXT_FETCH_PROVISION@@/g, () => renderCloudContextFetchProvision(cwd))
-    .replace(/@@CLOUD_ENV_VARS@@/g, () => renderCloudEnvBlock("antigravity", res, null))
-    .replace(/@@CLOUD_ENV_NOTES@@/g, () => renderCloudEnvNotes("antigravity", res))
-    .replace(/@@CLOUD_FINAL_CHECK@@/g, () => renderCloudFinalCheck("antigravity", cwd));
-  const dst = path.join(cwd, ANTIGRAVITY_CLOUD_RELPATH);
-  fs.mkdirSync(path.dirname(dst), { recursive: true });
-  fs.writeFileSync(dst, content, "utf-8");
-  fs.chmodSync(dst, 0o600);
-  return true;
-}
diff --git a/.bkit/core/engine/install/modules/antigravity.test.ts b/.bkit/core/engine/install/modules/antigravity.test.ts
index 030f19af2..4e64e70b8 100644
--- a/.bkit/core/engine/install/modules/antigravity.test.ts
+++ b/.bkit/core/engine/install/modules/antigravity.test.ts
@@ -315,22 +315,24 @@ describe("runAntigravityModule", () => {
     expect(ctx.advisories.some((a) => a.id === "antigravity-setup")).toBe(true);
   });
 
-  it("writes the cloud setup doc at 0600, and its own sweeps leave it there", () => {
-    const doc = path.join(tmpDir, ANTIGRAVITY_PLUGIN_DIR, "bkit-cloud.md");
+  const CLOUD_FILES = ["bkit-cloud.md", ".env.bkit-cloud"].map((name) =>
+    path.join(ANTIGRAVITY_PLUGIN_DIR, name),
+  );
+
+  it("writes the cloud guide and keys file at 0600, and its own sweeps leave them there", () => {
     const ctx = makeCtx();
     runAntigravityModule(ctx);
-    expect(fs.statSync(doc).mode & 0o777).toBe(0o600);
-    // Untracked: its values are this machine's own.
-    expect(ctx.ws.writes.map((w) => w.path)).not.toContain(
-      path.join(ANTIGRAVITY_PLUGIN_DIR, "bkit-cloud.md"),
-    );
     renderAntigravityAgentsSkills(makeCtx());
-    expect(fs.existsSync(doc)).toBe(true);
+    for (const rel of CLOUD_FILES) {
+      expect(fs.statSync(path.join(tmpDir, rel)).mode & 0o777, rel).toBe(0o600);
+      // Untracked: both are this machine's own.
+      expect(ctx.ws.writes.map((w) => w.path)).not.toContain(rel);
+    }
   });
 
   it("a dry run writes no secrets", () => {
     runAntigravityModule(makeCtx({ dryRun: true }));
-    expect(fs.existsSync(path.join(tmpDir, ANTIGRAVITY_PLUGIN_DIR, "bkit-cloud.md"))).toBe(false);
+    for (const rel of CLOUD_FILES) expect(fs.existsSync(path.join(tmpDir, rel)), rel).toBe(false);
   });
 
   it("warns when Codex is also installed (skill-overlap advisory)", () => {
diff --git a/.bkit/core/engine/install/modules/antigravity.ts b/.bkit/core/engine/install/modules/antigravity.ts
index 590402014..f3fb57479 100644
--- a/.bkit/core/engine/install/modules/antigravity.ts
+++ b/.bkit/core/engine/install/modules/antigravity.ts
@@ -18,7 +18,11 @@ import {
   getWorkflowsRoot,
   getPromptsRoot,
 } from "../../shared/package-roots.js";
-import { ANTIGRAVITY_CLOUD_RELPATH, writeAntigravityCloudDoc } from "../cloud-env.js";
+import {
+  ANTIGRAVITY_CLOUD_RELPATH,
+  cloudGuideLogNote,
+  writeAntigravityCloudDoc,
+} from "../cloud-env.js";
 import { type IssueTracker, DEFAULT_ISSUE_TRACKER } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
@@ -36,7 +40,8 @@ import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite
 //   .agents/plugins/bkit/skills/bkit-<wf>/SKILL.md — workflow entry points (skills)
 //   .agents/plugins/bkit/agents/<name>.md         — subagent prompt definitions
 //   .agents/plugins/bkit/hooks.json + hooks/      — SessionStart + PreToolUse hooks
-//   .agents/plugins/bkit/bkit-cloud.md            — generated cloud setup doc (gitignored)
+//   .agents/plugins/bkit/bkit-cloud.md            — generated cloud setup guide (gitignored)
+//   .agents/plugins/bkit/.env.bkit-cloud          — generated cloud keys (gitignored, 0600)
 //
 // `.agents/` ROOT stays the dedicated Codex install: Codex workflow skills live at
 // `.agents/skills/bkit-<wf>/SKILL.md` and this module never writes there.
@@ -259,14 +264,11 @@ export function runAntigravityModule(ctx: ModuleContext): void {
     }
   }
 
-  // Generated copy-paste-ready Remote Agents setup doc. Twin of `.claude/bkit-cloud.md`
-  // (runClaudeModule): UNTRACKED + gitignored, inlines REAL secret values resolved from
-  // `.envrc`, never enters ws.writes / canonicalHashes / `bkit check` drift. Skipped on
-  // dry-run (`bkit check`), which never writes secrets. Upgrade regenerates it via the same
-  // helper (see runUpgrade caller).
+  // Generated Remote Agents setup guide and its keys file: twins of the Claude pair
+  // (runClaudeModule), under the same rules.
   if (!dryRun && writeAntigravityCloudDoc(process.cwd(), ctx.tokens)) {
     console.log(
-      `${logPrefix} ${tag}antigravity: ${ANTIGRAVITY_CLOUD_RELPATH} (generated — gitignored, holds resolved secrets)`,
+      `${logPrefix} ${tag}antigravity: ${ANTIGRAVITY_CLOUD_RELPATH} (generated — ${cloudGuideLogNote("antigravity")})`,
     );
   }
 
diff --git a/.bkit/core/engine/install/modules/claude.ts b/.bkit/core/engine/install/modules/claude.ts
index 248925592..28f3d56de 100644
--- a/.bkit/core/engine/install/modules/claude.ts
+++ b/.bkit/core/engine/install/modules/claude.ts
@@ -24,7 +24,12 @@ import {
 } from "../../shared/package-roots.js";
 import { type IssueTracker, DEFAULT_ISSUE_TRACKER } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
-import { writeClaudeCloudDoc, resolveClaudeDerivedAllows } from "../cloud-env.js";
+import {
+  CLAUDE_CLOUD_RELPATH,
+  cloudGuideLogNote,
+  writeClaudeCloudDoc,
+  resolveClaudeDerivedAllows,
+} from "../cloud-env.js";
 import { renderClaudeSettingsJson } from "../shell-permissions.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { CONFIG_DEFAULTS } from "../../shared/settings.js";
@@ -305,16 +310,14 @@ export function runClaudeModule(ctx: ModuleContext): void {
     }
   }
 
-  // Generated copy-paste-ready Claude-on-web setup doc — `.claude/bkit-cloud.md`.
-  // UNTRACKED + gitignored (see the shared payload's gitignore): writeClaudeCloudDoc
-  // inlines REAL secret values resolved from the consumer's `.envrc` (dotenv
-  // sources minus its unsets minus session-hijack keys, per install/cloud-env.ts), so
-  // it is never committed and does NOT enter ws.writes / canonicalHashes / `bkit check`
-  // drift (values are machine-local). Skipped on dry-run (`bkit check`), which never
-  // writes secrets. Upgrade regenerates it via the same helper (see runUpgrade caller).
+  // Generated Claude-on-web setup guide, `.claude/bkit-cloud.md`, and its keys file
+  // (install/cloud-env.ts). Both UNTRACKED + gitignored by the block the core module wrote
+  // first, and never in ws.writes / canonicalHashes / `bkit check` drift (machine-local).
+  // Skipped on dry-run (`bkit check`), which never writes secrets. Upgrade regenerates both
+  // via the same helper (see runUpgrade caller).
   if (!dryRun && writeClaudeCloudDoc(process.cwd(), tokens)) {
     console.log(
-      `${logPrefix} ${tag}claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)`,
+      `${logPrefix} ${tag}claude: ${CLAUDE_CLOUD_RELPATH} (generated — ${cloudGuideLogNote("claude")})`,
     );
   }
 }
diff --git a/.bkit/core/engine/install/modules/cloud.integration.test.ts b/.bkit/core/engine/install/modules/cloud.integration.test.ts
index 7359c87a7..1472b8b96 100644
--- a/.bkit/core/engine/install/modules/cloud.integration.test.ts
+++ b/.bkit/core/engine/install/modules/cloud.integration.test.ts
@@ -140,6 +140,7 @@ describe("runCloudModule — opt-in cloud agents (post-CI auto-routing)", () =>
     expect(advisory).toBeDefined();
     expect(advisory!.action).toContain("--codex");
     expect(advisory!.action).toContain(".codex/bkit-cloud.md");
+    expect(advisory!.action).toContain(".codex/.env.bkit-cloud");
     expect(advisory!.action).toContain("BKIT_OPENAI_API_KEY");
     expect(ctx.ws.writes).toEqual([]);
     expect(fs.existsSync(path.join(tmpDir, routerRel))).toBe(false);
@@ -149,6 +150,17 @@ describe("runCloudModule — opt-in cloud agents (post-CI auto-routing)", () =>
     expect(pkg.bkit?.cloud?.agent).toBe("codex");
   });
 
+  it.each(["claude", "cursor"] as const)(
+    "%s: cloud-env-customize points at the keys file for values and the guide for steps",
+    (cloudVariant) => {
+      const ctx = makeCtx({ cloudVariant, issueTracker: "github" });
+      runCloudModule(ctx);
+      const { action } = ctx.advisories.find((a) => a.id === "cloud-env-customize")!;
+      expect(action).toMatch(new RegExp(`values.* are in \\.${cloudVariant}/\\.env\\.bkit-cloud`));
+      expect(action).toContain(`.${cloudVariant}/bkit-cloud.md`);
+    },
+  );
+
   it("%s variant under %s names only that tracker's key", () => {
     const trackerKeys = [
       ["github", "BKIT_GH_TOKEN"],
diff --git a/.bkit/core/engine/install/modules/cloud.ts b/.bkit/core/engine/install/modules/cloud.ts
index 9df678ef4..eb974dd27 100644
--- a/.bkit/core/engine/install/modules/cloud.ts
+++ b/.bkit/core/engine/install/modules/cloud.ts
@@ -133,7 +133,7 @@ export function runCloudModule(ctx: ModuleContext): void {
         "Cloud agents (codex) use the unified cloud workflow and openai/codex-action with the installed Codex host.",
       action:
         routerSetup +
-        "  - Install the Codex host first: `bkit install --codex`. Copy the environment setup from `.codex/bkit-cloud.md` (gitignored).\n" +
+        "  - Install the Codex host first: `bkit install --codex`. Set up the environment from `.codex/bkit-cloud.md`; paste its keys yourself from `.codex/.env.bkit-cloud` (both gitignored).\n" +
         "  - Add `BKIT_OPENAI_API_KEY` to repo Actions secrets. The router starts the codex job only when codex is the recorded agent and its credential is set.\n" +
         trackerLines +
         "\nVendor-native `@Codex` mentions and Codex for Linear are configured separately; bkit documents them and does not install them.",
@@ -168,7 +168,7 @@ export function runCloudModule(ctx: ModuleContext): void {
       detect: `Cloud environment setup combines the repo templates and the ${variant} dashboard.`,
       action:
         environment +
-        ` Copy-paste-ready values resolved from your .envrc are in .${variant}/bkit-cloud.md (gitignored).\n` +
+        ` The steps are in .${variant}/bkit-cloud.md. The values, resolved from your .envrc, are in .${variant}/.env.bkit-cloud; paste them yourself (both gitignored).\n` +
         trackerLines,
     });
   }
diff --git a/.bkit/core/engine/install/modules/codex.ts b/.bkit/core/engine/install/modules/codex.ts
index 7cdec56bc..567f685a0 100644
--- a/.bkit/core/engine/install/modules/codex.ts
+++ b/.bkit/core/engine/install/modules/codex.ts
@@ -19,7 +19,7 @@ import {
 import { type IssueTracker, DEFAULT_ISSUE_TRACKER } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
-import { writeCodexCloudDoc } from "../cloud-env.js";
+import { CODEX_CLOUD_RELPATH, cloudGuideLogNote, writeCodexCloudDoc } from "../cloud-env.js";
 import { writeCodexRulesArtifact } from "../shell-permissions.js";
 import type { ModuleContext } from "./index.js";
 import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite } from "./core.js";
@@ -264,14 +264,11 @@ export function runCodexModule(ctx: ModuleContext): void {
     }
   }
 
-  // Generated copy-paste-ready Codex Cloud setup doc — `.codex/bkit-cloud.md`. Twin of
-  // `.claude/bkit-cloud.md` (runClaudeModule): UNTRACKED + gitignored, inlines REAL secret
-  // values resolved from `.envrc`, never enters ws.writes / canonicalHashes / `bkit check`
-  // drift. Skipped on dry-run (`bkit check`), which never writes secrets. Upgrade
-  // regenerates it via the same helper (see runUpgrade caller).
+  // Generated Codex Cloud setup guide, `.codex/bkit-cloud.md`, and its keys file: twins of the
+  // Claude pair (runClaudeModule), under the same rules.
   if (!dryRun && writeCodexCloudDoc(process.cwd(), ctx.tokens)) {
     console.log(
-      `${logPrefix} ${tag}codex: .codex/bkit-cloud.md (generated — gitignored, holds resolved secrets)`,
+      `${logPrefix} ${tag}codex: ${CODEX_CLOUD_RELPATH} (generated — ${cloudGuideLogNote("codex")})`,
     );
   }
 
diff --git a/.bkit/core/engine/install/modules/cursor.ts b/.bkit/core/engine/install/modules/cursor.ts
index d10906474..a1ff7e26a 100644
--- a/.bkit/core/engine/install/modules/cursor.ts
+++ b/.bkit/core/engine/install/modules/cursor.ts
@@ -14,7 +14,12 @@ import {
 import { DEFAULT_ISSUE_TRACKER } from "../manifest.js";
 export { CURSOR_HOOK_EVENTS } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
-import { writeCursorCloudDoc, writeCursorCliPermissionsArtifact } from "../cloud-env.js";
+import {
+  CURSOR_CLOUD_RELPATH,
+  cloudGuideLogNote,
+  writeCursorCloudDoc,
+  writeCursorCliPermissionsArtifact,
+} from "../cloud-env.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import type { ModuleContext } from "./index.js";
 import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite } from "./core.js";
@@ -226,16 +231,11 @@ export function runCursorModule(ctx: ModuleContext): void {
       "then relaunch from Dock.",
   });
 
-  // Generated copy-paste-ready Cursor Background Agents setup doc — `.cursor/bkit-cloud.md`.
-  // Twin of `.claude/bkit-cloud.md` (runClaudeModule): UNTRACKED + gitignored, inlines REAL
-  // secret values resolved from `.envrc` — the same tracker-independent set as the Claude
-  // doc. Never enters ws.writes / canonicalHashes / `bkit check` drift — values are
-  // machine-local and expected to differ. Skipped on dry-run (`bkit check`) so a read-only
-  // check never writes secrets. Upgrade regenerates it via the same helper (see runUpgrade
-  // caller).
+  // Generated Cursor Cloud Agents setup guide, `.cursor/bkit-cloud.md`, and its keys file:
+  // twins of the Claude pair (runClaudeModule), under the same rules.
   if (!dryRun && writeCursorCloudDoc(process.cwd(), tokens)) {
     console.log(
-      `${logPrefix} ${tag}cursor: .cursor/bkit-cloud.md (generated — gitignored, holds resolved secrets)`,
+      `${logPrefix} ${tag}cursor: ${CURSOR_CLOUD_RELPATH} (generated — ${cloudGuideLogNote("cursor")})`,
     );
   }
 }
diff --git a/.bkit/core/engine/install/network-allowlist.test.ts b/.bkit/core/engine/install/network-allowlist.test.ts
index ac03bf5c0..76bde2706 100644
--- a/.bkit/core/engine/install/network-allowlist.test.ts
+++ b/.bkit/core/engine/install/network-allowlist.test.ts
@@ -8,7 +8,6 @@ import {
   renderNetworkAllowlist,
   writeNetworkAllowlist,
 } from "./network-allowlist";
-import { BKIT_SHIPPED_NETWORK_HOSTS, egressFingerprint } from "./cloud-env";
 import { writeBkitVersion } from "./version-file";
 import type { WriteSet } from "./write";
 
@@ -85,67 +84,10 @@ describe("writeNetworkAllowlist — .bkit/allowlist.json", () => {
     expect(doc.domains).toContain("*.example.invalid");
   });
 
-  it("records the fingerprint of its own domains list", () => {
+  it("holds the domains list and nothing else", () => {
     run(false);
     const doc = JSON.parse(fs.readFileSync(path.join(tmpDir, NETWORK_ALLOWLIST_RELPATH), "utf-8"));
-    expect(doc.fingerprint).toMatch(/^[0-9a-f]{8}$/);
-    expect(doc.fingerprint).toBe(egressFingerprint(doc.domains));
-  });
-
-  it("moves the fingerprint when allowed-domains changes", () => {
-    const stamp = (): string =>
-      JSON.parse(fs.readFileSync(path.join(tmpDir, NETWORK_ALLOWLIST_RELPATH), "utf-8"))
-        .fingerprint;
-    run(false);
-    const before = stamp();
-    expect(before).toMatch(/^[0-9a-f]{8}$/);
-    write(
-      ".agents/context.md",
-      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nexample.invalid\n<!-- allowed-domains:end -->\n",
-    );
-    run(false);
-    const after = stamp();
-    expect(after).toMatch(/^[0-9a-f]{8}$/);
-    expect(after).not.toBe(before);
-  });
-
-  it("records widenedFingerprint of the Cursor and Codex list", () => {
-    run(false);
-    const shippedOnly = JSON.parse(
-      fs.readFileSync(path.join(tmpDir, NETWORK_ALLOWLIST_RELPATH), "utf-8"),
-    );
-    expect(shippedOnly.widenedFingerprint).toMatch(/^[0-9a-f]{8}$/);
-    expect(shippedOnly.widenedFingerprint).toBe(egressFingerprint(BKIT_SHIPPED_NETWORK_HOSTS));
-
-    write(
-      ".agents/context.md",
-      `<!-- bkit:end -->\n<!-- allowed-domains:start -->\n${BKIT_SHIPPED_NETWORK_HOSTS[0]}\nexample.invalid\n<!-- allowed-domains:end -->\n`,
-    );
-    run(false);
-    const withConsumer = JSON.parse(
-      fs.readFileSync(path.join(tmpDir, NETWORK_ALLOWLIST_RELPATH), "utf-8"),
-    );
-    expect(withConsumer.widenedFingerprint).toBe(
-      egressFingerprint([...BKIT_SHIPPED_NETWORK_HOSTS, "example.invalid", "*.example.invalid"]),
-    );
-    expect(withConsumer.widenedFingerprint).not.toBe(withConsumer.fingerprint);
-  });
-
-  it("moves widenedFingerprint when allowed-domains changes", () => {
-    const stamp = (): string =>
-      JSON.parse(fs.readFileSync(path.join(tmpDir, NETWORK_ALLOWLIST_RELPATH), "utf-8"))
-        .widenedFingerprint;
-    run(false);
-    const before = stamp();
-    expect(before).toMatch(/^[0-9a-f]{8}$/);
-    write(
-      ".agents/context.md",
-      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nexample.invalid\n<!-- allowed-domains:end -->\n",
-    );
-    run(false);
-    const after = stamp();
-    expect(after).toMatch(/^[0-9a-f]{8}$/);
-    expect(after).not.toBe(before);
+    expect(Object.keys(doc)).toEqual(["domains"]);
   });
 });
 
diff --git a/.bkit/core/engine/install/network-allowlist.ts b/.bkit/core/engine/install/network-allowlist.ts
index ce9c8e7e0..27a2d6a95 100644
--- a/.bkit/core/engine/install/network-allowlist.ts
+++ b/.bkit/core/engine/install/network-allowlist.ts
@@ -6,11 +6,7 @@
 
 import * as fs from "node:fs";
 import * as path from "node:path";
-import {
-  egressFingerprint,
-  resolveNetworkAllowlist,
-  resolveWidenedNetworkAllowlist,
-} from "./cloud-env.js";
+import { resolveNetworkAllowlist } from "./cloud-env.js";
 import { readBkitVersion } from "./version-file.js";
 import type { WriteSet } from "./write.js";
 
@@ -20,26 +16,9 @@ export const NETWORK_ALLOWLIST_RELPATH = path.join(".bkit", "allowlist.json");
 /** Where the cursor module wrote the allowlist up to 5.2.4 (migrated away). */
 export const RETIRED_NETWORK_ALLOWLIST_RELPATH = path.join(".cursor", "allowlist.json");
 
-/**
- * The allowlist file body: `{ domains, fingerprint, widenedFingerprint }` — `domains` is
- * apex + `*.` wildcard per base, sorted; `fingerprint` is the 8-hex stamp of that list
- * (Claude cloud bootstrap); `widenedFingerprint` is the 8-hex stamp of the exact-hosts
- * plus widened consumer-domains list (Cursor sessionStart hook and Codex Install script).
- */
+/** The allowlist file body: `domains` is apex + `*.` wildcard per base, sorted. */
 export function renderNetworkAllowlist(cwd: string): string {
-  const domains = resolveNetworkAllowlist(cwd);
-  const widened = resolveWidenedNetworkAllowlist(cwd);
-  return (
-    JSON.stringify(
-      {
-        domains,
-        fingerprint: egressFingerprint(domains),
-        widenedFingerprint: egressFingerprint(widened),
-      },
-      null,
-      2,
-    ) + "\n"
-  );
+  return JSON.stringify({ domains: resolveNetworkAllowlist(cwd) }, null, 2) + "\n";
 }
 
 /**
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 4b770e77e..0eddc8196 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -1,15 +1,8 @@
-{"schema":3,"ts":1798550957599,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":4,"lastConfirmed":1798550957599}
-{"schema":3,"ts":1798550965820,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":5,"lastConfirmed":1798550965820}
-{"schema":3,"ts":1798551083599,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":6,"lastConfirmed":1798551083599}
-{"schema":3,"ts":1798551113981,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":44,"lastConfirmed":1798551113981}
-{"schema":3,"ts":1798551267667,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":7,"lastConfirmed":1798551267667}
-{"schema":3,"ts":1798551322089,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":8,"lastConfirmed":1798551322089}
-{"schema":3,"ts":1798552558789,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":9,"lastConfirmed":1798552558789}
-{"schema":3,"ts":1798552638339,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":10,"lastConfirmed":1798552638339}
-{"schema":3,"ts":1798552717863,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":11,"lastConfirmed":1798552717863}
-{"schema":3,"ts":1798554061866,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":12,"lastConfirmed":1798554061866}
 {"schema":3,"ts":1798585616911,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":13,"lastConfirmed":1798585616911}
 {"schema":3,"ts":1798585624485,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":14,"lastConfirmed":1798585624485}
 {"schema":3,"ts":1798585825947,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":15,"lastConfirmed":1798585825947}
 {"schema":3,"ts":1798585850983,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":45,"lastConfirmed":1798585850983}
 {"schema":3,"ts":1798586453885,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":16,"lastConfirmed":1798586453885}
+{"schema":3,"ts":1798586540609,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":17,"lastConfirmed":1798586540609}
+{"schema":3,"ts":1798588165979,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":18,"lastConfirmed":1798588165979}
+{"schema":3,"ts":1798588273222,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":19,"lastConfirmed":1798588273222}
diff --git a/.bkit/issues.jsonl b/.bkit/issues.jsonl
index 987068b1b..76f8dbf19 100644
--- a/.bkit/issues.jsonl
+++ b/.bkit/issues.jsonl
@@ -278,3 +278,4 @@
 {"schema":3,"ts":1798516240043,"firstTs":1798516240043,"updates":1,"kind":"feature","key":"1192-feature-fix-loops","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-close-workflow"},"category":"agentic","summary":"Feature 1192-feature-fix-loops reached BUILT after build close.","description":"Build closed for 1192-feature-fix-loops","status":"BUILT"}
 {"schema":3,"ts":1798529430038,"firstTs":1797325918229,"updates":2,"kind":"feature","key":"1155-ask-owner-change","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-close-workflow"},"category":"agentic","summary":"Feature 1155-ask-owner-change reached BUILT after build close.","description":"Build closed for 1155-ask-owner-change","status":"BUILT"}
 {"schema":3,"ts":1798584081652,"firstTs":1798584081652,"updates":1,"kind":"feature","key":"1318-protect-github-token","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"category":"agentic","summary":"Feature 1318-protect-github-token reached BUILT after build close.","description":"Build closed for 1318-protect-github-token","status":"BUILT"}
+{"schema":3,"ts":1798587406293,"firstTs":1798587406293,"updates":1,"kind":"feature","key":"1320-set-node-floor","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"category":"agentic","summary":"Feature 1320-set-node-floor reached BUILT after build close.","description":"Build closed for 1320-set-node-floor","status":"BUILT"}
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index c45fa35c7..f866333d1 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -159,7 +159,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 | `knowledge` | `key`, `summary`, `description?`, `rootCause?`, `remediation?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
 | `decision` | `key`, `summary`, `description?`, `rationale?`, `alternatives?`, `status:"ACTIVE"\|"SUPERSEDED"?`, `decided?:{by, step?, goal?}` (`by` `owner` or `agent`, filled by the engine from the writer; `step` the `Decision order` step; `goal` the goal, when one decided). |
 | `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions, compactionRulesRereads?}, main:{turns, tokens, context:{peak}, compactions, compactionRulesRereads?, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `compactionRulesRereads` = compactions followed by a `.agents/rules.md` read before the next compaction, `<= compactions` and summed across `main` and `agents.byAgent[*].usage`; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Cursor, or an Antigravity call naming no step with a time); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
-| `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer` status rows, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
+| `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer`, or `decision-answer` by `owner\|manager` without `why: rerun`, whichever comes first, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
 | `feature` | `key` (the FID), `category` (§ Categories), `summary`, `description`, `status:"DESIGNED"\|"PLANNED"\|"BUILT"\|"DEBUGGED"\|"SHIPPED"\|"ABANDONED"` (required — no severity; see `docs/roadmap.md`), `shippedAt:number?` (§ Ship Date). |
 
 ## Who Wrote It — `by.step` vs `by.subagent` vs `by.model`
@@ -437,7 +437,7 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
 - A `directed-signoff` row records what was said and never ticks a box or satisfies a human sign-off gate.
 - `redTest` names the test that fails before a code fix, or `none` for a docs or help-text fix.
 - Write one row per commit. Every row of one episode carries the same `episode`, so counters group distinct `episode` values rather than rows.
-- `owner-pause` and `owner-answer` stay hand-written under their exact names because the engine reads them to measure owner wait time. `owner-answer` accepts an optional `by` (`owner|manager`), and a row without it means `owner`.
+- `owner-pause` and `owner-answer` stay hand-written under their exact names because the engine reads them to measure owner wait time. A wait also ends at the first `decision-answer` by `owner` or `manager`, other than an automatic re-run (`why: rerun`), when that row comes first. `owner-answer` accepts an optional `by` (`owner|manager`), and a row without it means `owner`.
 - A manager records an act on the owner's behalf with `by: owner` and `via: manager`, and records its own act with `by: manager`.
 
 **Field names:**
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 396be0379..64d18d55e 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -624,9 +624,9 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | **Cursor** | Generated `.bkit/allowlist.json` read at runtime by `.cursor/hooks/bkit-guardrails.cjs` | Cursor has no project settings equivalent to Claude `permissions` / OpenCode `permission` for curl host globs. Parity is a hook (`beforeShellExecution`): refuse `curl`/`wget` once unless every URL host is on the allowlist. |
 | **OpenCode** | Read at runtime from `.bkit/allowlist.json` by `.opencode/plugin/bkit-guardrails.js`; `.opencode/opencode.json` holds `permission.webfetch: "allow"`; upgrade keeps a `permission.webfetch` map only when it holds a row that is not `"allow"`, a choice of yours. Substring `curl` / `wget` allows an earlier install wrote are reported by the `opencode-substring-fetch-grants` advisory for owner review, never removed | The plugin refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the allowlist and runs the identical retry. It compares each URL's parsed host, with `host` or `*.host` allowed for an allowlisted `host`, so a domain inside a query or user-info part never matches (no glob over the whole URL string). |
 
-**`.bkit/allowlist.json`:** core-owned. It is written on every install / upgrade whatever the host set, and removed by full uninstall. Do not hand-edit it, because install / upgrade rewrites it whole. Change `allowed-domains` instead. `bkit check` fails when it is missing or stale. It carries `domains`, `fingerprint` (the Claude list) and `widenedFingerprint` (the Cursor and Codex list), which each cloud setup compares against `BKIT_CLOUD_ALLOWLIST_FINGERPRINT`. The hook finds it from the payload's repo dirs (`workspace_roots`, `cwd`, Antigravity `workspacePaths`), then its own cwd, walking up to the `.git` root, because Antigravity runs plugin hooks from the plugin dir. When the file is missing, every host reads as unknown. The hook embeds no list, because a second copy drifts from the registry silently.
+**`.bkit/allowlist.json`:** core-owned. It is written on every install / upgrade whatever the host set, and removed by full uninstall. Do not hand-edit it, because install / upgrade rewrites it whole. Change `allowed-domains` instead. `bkit check` fails when it is missing or stale. It carries `domains` only. The hook finds it from the payload's repo dirs (`workspace_roots`, `cwd`, Antigravity `workspacePaths`), then its own cwd, walking up to the `.git` root, because Antigravity runs plugin hooks from the plugin dir. When the file is missing, every host reads as unknown. The hook embeds no list, because a second copy drifts from the registry silently.
 
-**Cloud egress (separate):** the derived registry, unioned with the same `allowed-domains`, feeds the paste instructions in `.claude/bkit-cloud.md` / `.codex/bkit-cloud.md` / `.cursor/bkit-cloud.md` for the dashboard network lists. Antigravity documents no such list. That is proxy egress, not local agent permission files. See `.agents/context.md` § Allowed domains and `.bkit/cloud.md`.
+**Cloud sessions:** the hosts' own network setting is open on every cloud (`.bkit/cloud.md` § Generated setup files), so this allowlist works the same in the cloud as locally, wherever the host runs bkit's hooks.
 
 ### MCP servers — one source, five hosts
 
@@ -815,13 +815,13 @@ bkit ships no default: the setting also hides each person's own connectors (mail
 | --- | --- | --- | --- | --- |
 | Where env config lives | Claude app (per-environment), not in repo | ChatGPT **Settings** > **Codex Cloud** > **Environments** (per-environment), not in repo | In repo (`.cursor/`), selected by one saved environment in the dashboard | Antigravity **Project Settings** > **Environment**, not in repo |
 | Custom base image | Not supported — setup script layers on top of Anthropic-managed Ubuntu 24.04 | Not used — install script layers on Codex's image | Supported — `.cursor/Dockerfile` | Not documented |
-| Cold-start cache | Saved machine, reused until the setup script or the allowed domains change, or for roughly two days | Published environment | The active Build | None: a fresh machine per conversation |
+| Cold-start cache | Saved machine, reused until the setup script or the network access changes, or for roughly two days | Published environment | The active Build | None: a fresh machine per conversation |
 | Per-snapshot install | `.claude/hooks/bkit-cloud-bootstrap.sh` (SessionStart, fires when `CLAUDE_CODE_REMOTE=true`) | Install script tail (`pnpm install`, `vale sync`, `gh auth login`) | `.cursor/environment.json` → `install`, in each Build | Setup script tail (`pnpm install`, `vale sync`, `gh auth login`) |
 | Build env | Setup script (paste-in via Claude app UI) | **Install script** (paste-in from `.codex/bkit-cloud.md`) | `.cursor/Dockerfile` (Cursor Cloud builds custom image) | Setup script (paste-in from `.agents/plugins/bkit/bkit-cloud.md`) |
 | Install / start | n/a (handled by bootstrap hook) | Install script | `.cursor/environment.json` → `install`, `start`, `terminals[]`, `env`, `ports` | Setup script |
 | Port forwarding | n/a | n/a | `.cursor/environment.json` → `terminals[].ports` | n/a |
 | Cloud-session detection | `CLAUDE_CODE_REMOTE=true` (env var) | None — bkit ships no Codex cloud hook | `.bkit/.runtime-cursor`, written by `.cursor/environment.json` → `install` in each Build | None — bkit ships no Antigravity cloud hook |
-| Default network | **Limited** with **Allow package managers**: package registries, GitHub and cloud SDKs | Package-manager domains + the domains you add (`*.` entries accepted), or unrestricted | Open, unless the account's **Network access** setting or a team policy limits it | No domain list documented |
+| Network access bkit's setup file chooses | **Full** | **Allow unrestricted internet access** on | **Allow all sites**, one setting for the whole account, which a team admin can lock | No domain setting documented |
 | Reusable across repos | Setup script yes (generic snapshot); environment no — one per repo (secrets / PAT scope are per-repo) | Install script yes; environment one per repo; **Personal vault** shares chosen secrets | No — Dockerfile per repo (copied from the bkit template and owned by the repo) | Setup script yes; project one per repo |
 | Secrets | Environment variables (everyone who uses the environment can read them; rotate PATs) | **Environment variables**; **HTTP secrets** = proxy-substituted, HTTP-only | **Runtime secret**s, each limited to the repos you choose | Environment variables; **Network secrets** = added to web requests only |
 | Tracker preflight + rules advisory | `.claude/hooks/bkit-preflight.sh` (SessionStart, non-blocking — one document carrying the rules-read advisory always, plus the guard's `additionalContext` HARD STOP when a tracker issue id is set) | None: Codex Cloud runs no agent hooks. Router: `bkit install --auto=codex --codex` adds the `codex` job in `bkit-cloud.yml` (`openai/codex-action`, `BKIT_OPENAI_API_KEY`) | None: Cloud Agents do not run `sessionStart` hooks (`.bkit/cloud.md` § Session guard per tracker) | `.agents/plugins/bkit/hooks/bkit-rules.cjs` advisory — unproven in remote conversations; no tracker guard |
diff --git a/.bkit/shared/.agents/plugins/bkit/bkit-cloud.md b/.bkit/shared/.agents/plugins/bkit/bkit-cloud.md
index f408a93bd..ea8d78ff4 100644
--- a/.bkit/shared/.agents/plugins/bkit/bkit-cloud.md
+++ b/.bkit/shared/.agents/plugins/bkit/bkit-cloud.md
@@ -1,25 +1,18 @@
-<!-- GENERATED by `bkit install --antigravity` — do NOT edit or commit. Regenerated every install/upgrade; holds resolved secrets and is gitignored. Reference: .bkit/cloud.md -->
+<!-- GENERATED by `bkit install --antigravity`, and again by every install and upgrade — do not edit or commit. Reference: .bkit/cloud.md -->
 
 # Antigravity Remote Agents Environment — {{PROJECT_NAME}}
 
-> 🔐 **CONTAINS REAL SECRETS**, resolved from this repo's `.envrc`. This file is
-> gitignored and holds live tokens — never commit or share it. The values only
-> leave your machine when you paste them into Antigravity's settings.
->
-> Regenerated on every `bkit install` / `bkit upgrade`. Full reference (PAT
-> permissions, sharing across repos): `.bkit/cloud.md`.
+> This file holds no keys. They are in `.agents/plugins/bkit/.env.bkit-cloud`. NEVER commit or share that file.
 
-This file sets up one Antigravity Remote project for this repo, with the same tools as the
-Claude, Cursor and Codex environments. Work through the sections in order. Each fenced block is
-one thing to paste. A remote conversation cannot see your local direnv, your user-level pnpm
-token or your GitHub Actions secrets.
+These steps set up one Antigravity Remote project for this repo. Do the sections in order.
+
+@@CLOUD_AGENT_ROUTE@@
 
 ## 1 · Check your account
 
-GitHub repos work with a personal Google Account only: Free, Google AI Plus, Google AI Pro or
-Google AI Ultra. Remote Agents also run on a work account, once an admin turns on **Hosted
-remote agents**, but such an account cannot attach a GitHub repo, so this setup does not work
-there. Gemini Enterprise has no Remote Agents.
+Use a personal Google Account: Free, Google AI Plus, Google AI Pro or Google AI Ultra. A work account
+cannot attach a GitHub repo, even when an admin has turned on **Hosted remote agents**. Gemini
+Enterprise has no Remote Agents.
 
 ## 2 · Create the project
 
@@ -31,25 +24,21 @@ there. Gemini Enterprise has no Remote Agents.
    all repositories.
 4. Select this repo and add it, which creates the project. Create one project per repo, because the
    keys belong to one repo.
-5. The project starts with the repo's name. In its **Project Settings**, select the pencil and
-   rename it to **{{PROJECT_NAME}}**.
+5. In its **Project Settings**, select the pencil and rename the project to **{{PROJECT_NAME}}**.
 
 ## 3 · Setup script
 
-Open **Project Settings** > **Environment** > **Setup script**, and paste this script. It finds
-this repo's clone, installs the pinned tools, each checked against its sha256, and then installs
-the repo's dependencies.
-
-Every new conversation starts on a fresh machine and runs the whole script again.
+Open **Project Settings** > **Environment** > **Setup script** and paste this script, which installs
+the pinned tools and the repo's dependencies:
 
 ```bash
 #!/bin/bash
 set -euo pipefail
 warn() { echo "[cloud-setup] WARNING: $*" >&2; }
 
-# Find this repo's clone. This script starts in it only when the project has a single repo. So this
-# looks a few folders deep in a short list of places for a clone that holds bkit's plugin file. Of
-# several, it takes the one named like this repo, and never guesses.
+# This script starts in the repo's clone only when the project has a single repo. So look a few
+# folders deep for clones that hold bkit's plugin file. Of several, take the one named like this
+# repo, and never guess.
 REPO_SLUG="{{REPO_SLUG}}"
 SEARCH_PLACES=("$PWD" "$HOME" /home /workspace /workspaces /mnt)
 CLONES=()
@@ -130,12 +119,11 @@ fi
 echo "cloud setup done: node $(node --version), $(vale --version), $(gh --version | head -1), jq $(jq --version), pnpm $(pnpm -v), repo ${REPO_ROOT:-REPO NOT FOUND}${BKIT_UNAVAILABLE:+ — UNAVAILABLE: $BKIT_UNAVAILABLE}"
 ```
 
-Do not put a key in the script. Keys belong in the next section.
+Do not put a key in the script. Keys belong in § 4.
 
 ## 4 · Environment variables
 
-In the same **Project Settings** > **Environment** screen, select **+ Add variable** and paste
-the block. It takes `.env` text.
+On the same screen, select **+ Add variable** and paste the lines. The field takes `.env` text.
 
 @@CLOUD_ENV_VARS@@
 
@@ -143,32 +131,29 @@ the block. It takes `.env` text.
 
 @@CLOUD_ENV_NOTES@@
 
-- Google recommends **Network secrets** (**+ Add secret**) for API keys. The remote machine never
-  holds a network secret: Google adds it to web requests for the hosts you list. bkit's tokens
-  cannot be network secrets, because programs on the machine read them: `gh`, the MCP servers and
-  bkit's own tracker commands each need the real value. Use a network secret for an app key that
-  only goes out in web requests.
-- The Setup script cannot read these variables, so its output says that `BKIT_GH_TOKEN` is not
-  set. The conversation can read them. If `gh auth status` fails there, ask the agent to run
+- Do not put these keys under **Network secrets** (**+ Add secret**), although Google recommends that
+  for API keys. Google adds a network secret to web requests for the hosts you list, and the remote
+  machine never holds it. `gh`, the MCP servers and bkit's own tracker commands each need the real
+  value. Use a network secret for an app key that only goes out in web requests.
+- The Setup script cannot read these variables, so its output says that `BKIT_GH_TOKEN` is not set.
+  The conversation can read them. If `gh auth status` fails there, ask the agent to run
   `printf '%s' "$BKIT_GH_TOKEN" | gh auth login --with-token`.
-- The permissions that `BKIT_GH_TOKEN` needs are in `.bkit/cloud.md` § `BKIT_GH_TOKEN` — token
-  permissions.
 
 ## 5 · Network access
 
-Google's docs name no list of allowed domains for Remote Agents, so there is nothing to paste
-here. The permission preset (§ 6) decides whether an agent's commands can reach the network. The
-Setup script can reach it with either preset.
+There is nothing to set here: Google's docs name no list of allowed domains for Remote Agents. The
+permission preset (§ 6) decides whether an agent's commands can reach the network. The Setup script
+can reach it with either preset.
 
 ## 6 · Permissions
 
-Open **Settings** > **Permissions** and set the **Permission preset** for remote conversations.
+Open **Settings** > **Permissions** and set the **Permission preset** for remote conversations:
 
 - **Request Review** runs commands in a sandbox without network access, and asks you before
   sensitive operations. Use it for work that needs no network.
-- **Always proceed (Turbo)** runs every command without asking, and is the preset you start
-  with. Assume that its commands can reach any host. A `/bkit-*` workflow needs it, because it
-  uses the network and has to finish without you. bkit's guards do not check what it runs (§ 8).
+- **Always proceed (Turbo)** runs every command without asking, and is the preset you start with.
+  Assume that its commands can reach any host. A `/bkit-*` workflow needs it, because it uses the
+  network and has to finish without you. bkit's guards do not check what it runs (§ 8).
 
 You can also choose the preset for one conversation in its message box.
 
@@ -185,9 +170,8 @@ Setup script's output. Read every `WARNING` line.
 
 - **Loaded:** `AGENTS.md`, `GEMINI.md` and the skills under `.agents/skills`, bkit's workflows
   (`bkit-design` to `bkit-ship`) among them.
-- **Not loaded:** a repo's plugins under `.agents/plugins/`, with either permission preset. bkit's
-  agent hooks are in `.agents/plugins/bkit/`, so GateGuard, ReadGuard and the guardrails hook never
-  check a cloud change.
+- **Not loaded:** a repo's plugins under `.agents/plugins/`, with either permission preset. They hold
+  bkit's agent hooks, so no bkit guard checks a cloud change.
 
 Review every cloud change as unguarded. The git pre-push hook is installed.
 
@@ -201,5 +185,7 @@ agy --remote-agent --project="{{PROJECT_NAME}}"
 
 ## 10 · Update the environment
 
-After a `bkit upgrade` that changes this file, paste the changed blocks again, then start a new
-conversation. The script runs only when a conversation starts.
+After a `bkit upgrade` that changes this file or the keys file:
+
+1. Paste the changed script or keys again.
+2. Start a new conversation. The script runs only when a conversation starts.
diff --git a/.bkit/shared/.claude/bkit-cloud.md b/.bkit/shared/.claude/bkit-cloud.md
index 59073d8b4..afd12e70c 100644
--- a/.bkit/shared/.claude/bkit-cloud.md
+++ b/.bkit/shared/.claude/bkit-cloud.md
@@ -1,38 +1,36 @@
-<!-- GENERATED by `bkit install --claude` — do NOT edit or commit. Regenerated every install/upgrade; holds resolved secrets and is gitignored. Reference: .bkit/cloud.md -->
+<!-- GENERATED by `bkit install --claude`, and again by every install and upgrade — do not edit or commit. Reference: .bkit/cloud.md -->
 
 # Claude Code Cloud Environment — {{PROJECT_NAME}}
 
-> 🔐 **CONTAINS REAL SECRETS**, resolved from this repo's `.envrc`. This file is
-> gitignored and holds live tokens — never commit or share it. The values only
-> leave your machine when you paste them into claude.ai.
->
-> Regenerated on every `bkit install` / `bkit upgrade`. Full reference (PAT
-> permissions, auth flows, sharing across repos): `.bkit/cloud.md`.
+> This file holds no keys. They are in `.claude/.env.bkit-cloud`. NEVER commit or share that file.
 
-This file sets up one Claude Code cloud environment for this repo. Work through the sections in
-order. Each fenced block is one thing to paste. A cloud session cannot see your local direnv,
-your user-level pnpm token or your GitHub Actions secrets.
+These steps set up one Claude Code cloud environment for this repo. Do the sections in order.
+
+@@CLOUD_AGENT_ROUTE@@
 
 ## 1 · Open the environment form
 
 1. Open https://claude.ai/code on the screen where you start a new session.
-2. Open the environment selector, the first control in the row under the message box. If the
-   message box is in the middle of the window, open the **Environments** submenu. If it is
-   anywhere else, look under the **Cloud** heading.
+2. Open the environment selector, the first control in the row under the message box.
+   - **If** the message box is in the middle of the window → open the **Environments** submenu.
+   - **Else** → look under the **Cloud** heading.
 3. Select **New environment**.
 4. Name it **{{PROJECT_NAME}}**. Create one environment per repo, because the keys belong to one
    repo.
 
-The next three sections each fill one row of this form. Save it in § 5.
+§§ 2 to 4 each fill one row of this form, and § 5 saves it.
 
 ## 2 · Network access
 
-@@CLOUD_NETWORK_ALLOWLIST@@
+Select the **Network access** row. Choose **Full**, which lets a session reach any domain.
+
+bkit's guard refuses the first `curl` or `wget` to a domain that is not in `.bkit/allowlist.json`,
+and the same command then runs. To add a domain, declare it in `allowed-domains` in
+`.agents/context.md`, then run `bkit upgrade`.
 
 ## 3 · Setup script
 
-Select the **Setup script** row and paste this script. It installs the pinned tools, each checked
-against its sha256.
+Select the **Setup script** row and paste this script, which installs the pinned tools:
 
 ```bash
 #!/bin/bash
@@ -46,11 +44,9 @@ TOOLS_PREFIX=/usr/local
 [ -w "$TOOLS_PREFIX/bin" ] || TOOLS_PREFIX="$HOME/.local"
 mkdir -p "$TOOLS_PREFIX/bin"
 
-# Every download is pinned to a version and checked against its published sha256
-# before it is unpacked or made executable. The image targets linux/amd64.
-# Node — nodejs.org tarball checked against SHASUMS256.txt (linux-x64), same pin as
-# `.bkit/templates/.cursor/Dockerfile`. bkit needs Node >=24 and the base image ships
-# older majors, so this one leads PATH for every step below.
+# Every download is pinned and checked against its published sha256 before use. The image is
+# linux/amd64. Node has the same pin as `.bkit/templates/.cursor/Dockerfile`. bkit needs Node
+# >=24.22.0 and the base image ships older majors, so this one leads PATH below.
 # renovate: datasource=node-version depName=node
 NODE_VERSION="24.22.2"
 NODE_SHA256="48cc0e21e048790e54c0cf5749c2725005313d652651c40b7a21feb9697aaf75"
@@ -62,8 +58,8 @@ if [ "$("$TOOLS_PREFIX/bin/node" --version 2>/dev/null || true)" != "v${NODE_VER
   tar -xJf "node-v${NODE_VERSION}-linux-x64.tar.xz" -C "$TOOLS_PREFIX" --strip-components=1
   rm -f "node-v${NODE_VERSION}-linux-x64.tar.xz"
 fi
-# Agent shells do not inherit this script's PATH. On Claude theirs lists the image's older Node
-# before /usr/local/bin, and ~/.local/bin before both, so the pinned Node is linked there too.
+# Agent shells do not inherit this PATH. On Claude theirs lists the image's older Node before
+# /usr/local/bin, and ~/.local/bin before both, so the pinned Node is linked there too.
 if [ "$TOOLS_PREFIX" != "$HOME/.local" ]; then
   mkdir -p "$HOME/.local/bin"
   for tool in node npm npx corepack; do
@@ -89,9 +85,7 @@ GH_VERSION="2.103.3"
 GH_SHA256="4c806978ffce1cec70853302a56d70ac6da4f19bae7adca4e1a8ab00633dd91d"
 if ! command -v gh >/dev/null 2>&1; then
   cd /tmp
-  # Pinned release tarball from github.com (same host + install style as vale above),
-  # checked against the release's checksums.txt. Reliable regardless of the base
-  # image's apt repos; `apt install gh` is not (gh isn't in default repos).
+  # The default apt repos have no gh.
   curl -fsSLO --retry 3 --retry-all-errors "https://github.com/cli/cli/releases/download/v${GH_VERSION}/gh_${GH_VERSION}_linux_amd64.tar.gz"
   echo "${GH_SHA256}  gh_${GH_VERSION}_linux_amd64.tar.gz" | sha256sum -c -
   tar -xzf "gh_${GH_VERSION}_linux_amd64.tar.gz" -C "$TOOLS_PREFIX/bin" --strip-components=2 "gh_${GH_VERSION}_linux_amd64/bin/gh"
@@ -102,10 +96,7 @@ fi
 JQ_VERSION="1.8.2"
 JQ_SHA256="b1c22172dd303f3be49e935aa56aa48a8b7a46e0bc838b4997d3bb451495870f"
 if ! command -v jq >/dev/null 2>&1; then
-  # jq is a single static binary — fetched from the jqlang release (same github.com
-  # host as vale/gh above) and checked against the release's sha256sum.txt before it is
-  # installed. context-fetch blocks, including the .bkit/templates/context/ ones,
-  # pipe their output through `| jq …` and assume it is present; the base image may not ship it.
+  # context-fetch blocks pipe their output through jq, and the base image may not have it.
   cd /tmp
   curl -fsSLO --retry 3 --retry-all-errors "https://github.com/jqlang/jq/releases/download/jq-${JQ_VERSION}/jq-linux-amd64"
   echo "${JQ_SHA256}  jq-linux-amd64" | sha256sum -c -
@@ -125,18 +116,16 @@ fi
 echo "cloud setup done: node $(node --version), $(vale --version), $(gh --version | head -1), jq $(jq --version), pnpm $(pnpm -v)${BKIT_UNAVAILABLE:+ — UNAVAILABLE: $BKIT_UNAVAILABLE}"
 ```
 
-- The script runs as root, before Claude Code starts and before the environment's variables are
-  set, so it reads none of them.
-- Anthropic saves the finished machine, and later sessions start from it. The script runs again
-  after roughly two days, and when you change the script or the allowed domains.
-- Keep the script under roughly five minutes. A slower one is not saved, so every session runs it.
-- `pnpm install` and `vale sync` run at the start of each session instead, from
-  `.claude/hooks/bkit-cloud-bootstrap.sh`. `bkit install --auto=claude` tells you how to add that
-  hook. Without it, commands 6 and 7 in § 5 fail.
+- Add nothing to the script that needs a key: it runs before the environment's variables are set.
+- Keep the script under roughly five minutes. Anthropic saves the finished machine for later
+  sessions, but not when the script is slower. Every session then runs it.
+- `.claude/hooks/bkit-cloud-bootstrap.sh` runs `pnpm install` and `vale sync` at the start of each
+  session. Without that hook, commands 6 and 7 in § 5 fail. `bkit install --auto=claude` tells you
+  how to add it.
 
 ## 4 · Environment variables
 
-Select the **Environment variables** row and paste the block as it is. When you type a value
+Select the **Environment variables** row, then paste the lines as they are. When you type a value
 yourself, put quotes around one that contains a `#` or a line break, because Claude drops the rest
 of an unquoted line.
 
@@ -145,63 +134,51 @@ of an unquoted line.
 ### Notes
 
 @@CLOUD_ENV_NOTES@@
-
-- Put these keys here, not under **Network secrets**. A program that reads the token itself, such
-  as `gh auth login --with-token`, cannot read a network secret, and Anthropic never adds one to a
+- Do not put these keys under **Network secrets**. A program that reads the token itself, such as
+  `gh auth login --with-token`, cannot read a network secret, and Anthropic never adds one to a
   request to GitHub.
-- The permissions that `BKIT_GH_TOKEN` needs are in `.bkit/cloud.md` § `BKIT_GH_TOKEN` — token
-  permissions.
 
 ## 5 · Save and check
 
-Select **Add environment**. Your new session then uses this environment. If Claude answers
-`This needs a recent sign-in.`, select **Sign in again**, then save again.
+1. Select **Add environment**. If Claude answers `This needs a recent sign-in.`, select **Sign in
+   again**, then save again. Your new session then uses this environment.
+2. Keep this repo as the session's only one. Claude loads bkit's hooks only in a session that starts
+   with one repository.
 
 @@CLOUD_FINAL_CHECK@@
 
-Claude loads bkit's hooks only in a session that starts with one repository. Add no second repo
-to this session.
-
-Then check workspace trust. Without it, Claude Code ignores every `permissions.allow` row in
-`.claude/settings.json`, and no cloud session shows you that:
+Then have the same session run this check of workspace trust. Without trust, Claude Code ignores
+every `permissions.allow` row in `.claude/settings.json`, and no cloud session shows you that.
 
 ```bash
 jq -r --arg p "$(git rev-parse --show-toplevel)" \
   '.projects[$p].hasTrustDialogAccepted // "MISSING"' "${CLAUDE_CONFIG_DIR:-$HOME}/.claude.json"
 ```
 
-- `true` means that the allow rows apply.
-- `MISSING` means that this machine clones the repo to another folder than the setup script
-  expects. `.claude/hooks/bkit-cloud-bootstrap.sh` warns about it in each session. Run
+- `true` → the allow rows apply.
+- `MISSING` → the machine clones the repo to another folder than the setup script expects. Run
   `bkit upgrade` in a folder that has the repo's name, then paste the setup script again.
 
-The `/bkit-*` skills and bkit's subagents load from the committed `.claude/` folder. There is
-nothing to set up for them.
-
 ## 6 · Use it from the terminal
 
-1. Run `/remote-env` in Claude Code in your local terminal, and pick **{{PROJECT_NAME}}**. It
-   only sets the default: it starts no session and edits no environment.
-2. Start a session with `claude --cloud "{task}"`.
-
-The pick applies to every project on your machine, until you pick again. So run `/remote-env`
-again before you start a session for another repo. `claude --environment` cannot name this
-environment: it takes only the ID of a self-hosted one, which starts with `ccpool_`.
-
-`/remote-env` saves the environment's ID, which starts with `env_`. Print it with:
+1. Run `/remote-env` in Claude Code in your local terminal, and pick **{{PROJECT_NAME}}**. The pick
+   applies to every project on your machine, so pick again before you start a session for another
+   repo.
+2. Start a session with `claude --cloud "{task}"`. Do not use `claude --environment`, which takes only
+   the ID of a self-hosted environment.
+3. Print the environment's ID, which starts with `env_`:
 
-```bash
-jq -r '.remote.defaultEnvironmentId' "${CLAUDE_CONFIG_DIR:-$HOME/.claude}/settings.json"
-```
+   ```bash
+   jq -r '.remote.defaultEnvironmentId' "${CLAUDE_CONFIG_DIR:-$HOME/.claude}/settings.json"
+   ```
 
-Record it as `bkit.cloud.environments.claude` in `package.json`, the one place for it in this
-repo. The ID is not a secret. It works only for accounts that can use the environment, and a new
-environment is personal to yours.
+4. Record the ID as `bkit.cloud.environments.claude` in `package.json`. It is not a secret. It works
+   only for accounts that can use the environment, and a new environment is personal to yours.
 
 ## 7 · Update the environment
 
-After a `bkit upgrade` that changes this file:
+After a `bkit upgrade` that changes this file or the keys file:
 
 1. In the environment selector, hover over the environment's row and select the settings icon.
-2. Paste the changed blocks again, then select **Save changes**.
+2. Paste the changed script or keys again, then select **Save changes**.
 3. Start a new session. A running session keeps its old setup script.
diff --git a/.bkit/shared/.codex/bkit-cloud.md b/.bkit/shared/.codex/bkit-cloud.md
index 34c9ad13f..041c1a869 100644
--- a/.bkit/shared/.codex/bkit-cloud.md
+++ b/.bkit/shared/.codex/bkit-cloud.md
@@ -1,28 +1,23 @@
-<!-- GENERATED by `bkit install --codex` — do NOT edit or commit. Regenerated every install/upgrade; holds resolved secrets and is gitignored. Reference: .bkit/cloud.md -->
+<!-- GENERATED by `bkit install --codex`, and again by every install and upgrade — do not edit or commit. Reference: .bkit/cloud.md -->
 
 # Codex Cloud Environment — {{PROJECT_NAME}}
 
-> 🔐 **CONTAINS REAL SECRETS**, resolved from this repo's `.envrc`. This file is
-> gitignored and holds live tokens — never commit or share it. The values only
-> leave your machine when you paste them into ChatGPT's Codex settings.
->
-> Regenerated on every `bkit install` / `bkit upgrade`. Full reference (PAT
-> permissions, sharing across repos): `.bkit/cloud.md`.
+> This file holds no keys. They are in `.codex/.env.bkit-cloud`. NEVER commit or share that file.
 
-This file sets up one Codex Cloud environment for this repo, with the same tools as the
-Claude and Cursor environments. Work through the sections in order. Each fenced block is one
-thing to paste. A cloud task cannot see your local direnv, your user-level pnpm token or your
-GitHub Actions secrets.
+These steps set up one Codex Cloud environment for this repo. Do the sections in order.
+
+@@CLOUD_AGENT_ROUTE@@
 
 ## 1 · GitHub access
 
-Codex pushes through the GitHub app `ChatGPT Codex Connector`. A push is refused with a 403
-error when the app has no access to this repo.
+Codex pushes through the GitHub app `ChatGPT Codex Connector`. A push is refused with a 403 error
+when the app has no access to this repo.
 
-1. On GitHub, open **Settings** > **Applications** > **Installed GitHub Apps**. For a repo that
-   an organization owns, open that organization's **Settings** > **GitHub Apps** instead.
-2. Select **Configure** next to `ChatGPT Codex Connector`. If the app is not listed, connect
-   GitHub when § 2 prompts you, then come back to this step.
+1. On GitHub, open the installed apps:
+   - **If** an organization owns the repo → open that organization's **Settings** > **GitHub Apps**.
+   - **Else** → open **Settings** > **Applications** > **Installed GitHub Apps**.
+2. Select **Configure** next to `ChatGPT Codex Connector`. If the app is not listed, connect GitHub
+   when § 2 prompts you, then come back to this step.
 3. Under **Repository access**, include this repo, then select **Save**.
 
 ## 2 · Create the environment
@@ -31,25 +26,23 @@ error when the app has no access to this repo.
 2. Select this repo, and connect GitHub if ChatGPT prompts you.
 3. Name the environment **{{PROJECT_NAME}}**. Create one environment per repo, because the keys
    belong to one repo.
-4. Select **Get started**. Codex starts a machine, inspects the repo and proposes a setup of its
-   own, which the next sections replace. Do not publish yet.
+4. Select **Get started**. Codex proposes a setup of its own, which the next sections replace. Do not
+   publish yet.
 5. Go back to https://chatgpt.com/settings/codex-cloud and select **Edit** in the environment's
    **…** menu. Do §§ 3 to 5 on that page. Settings that you type into the chat's own panel are lost
    when publishing fails.
 
 ## 3 · Install script
 
-Replace whatever the **Install script** field holds with this script. It installs the pinned
-tools, each checked against its sha256, then the repo's dependencies. Codex runs it as the user
-`agent`, who has no root access, so the tools go into that user's `~/.local`.
+Replace whatever the **Install script** field holds with this script, which installs the pinned
+tools and the repo's dependencies:
 
 ```bash
 #!/bin/bash
 set -euo pipefail
 REPO_ROOT="$(git rev-parse --show-toplevel)"
 # Recorded first: the toolchain's download steps `cd /tmp`, where no repo is found.
-# Codex cloud reaches the internet through a proxy, which Node's own downloads (corepack) skip
-# unless this is set.
+# Node's own downloads (corepack) skip Codex's internet proxy unless this is set.
 export NODE_USE_ENV_PROXY=1
 
 @@CLOUD_TOOLCHAIN@@
@@ -67,63 +60,49 @@ if [ -n "${BKIT_GH_TOKEN:-}" ]; then
     || echo "[cloud-setup] gh auth login failed (non-blocking); gh will be unauthenticated" >&2
 fi
 
-if [ -f .bkit/allowlist.json ]; then
-  if ! command -v jq >/dev/null 2>&1; then
-    echo "[cloud-setup] jq is not on PATH — skipping allowlist fingerprint check" >&2
-  else
-    EXPECTED_FP=$(jq -r '.widenedFingerprint // empty' .bkit/allowlist.json 2>/dev/null || printf '')
-    if [[ "$EXPECTED_FP" =~ ^[0-9a-f]{8}$ ]]; then
-      FP_REFRESH="Refresh: run 'bkit upgrade', re-paste the list from .codex/bkit-cloud.md § Network access into the Codex environment, then set BKIT_CLOUD_ALLOWLIST_FINGERPRINT to the fingerprint printed there."
-      if [ -z "${BKIT_CLOUD_ALLOWLIST_FINGERPRINT:-}" ]; then
-        echo "[cloud-setup] WARNING: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is not set — set it to $EXPECTED_FP from .codex/bkit-cloud.md § Network access so stale dashboard lists are caught. $FP_REFRESH" >&2
-      elif ! [[ "$BKIT_CLOUD_ALLOWLIST_FINGERPRINT" =~ ^[0-9a-f]{8}$ ]]; then
-        echo "[cloud-setup] WARNING: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is not an 8-hex fingerprint (value not shown); the dashboard list may be stale (repo expects $EXPECTED_FP). $FP_REFRESH" >&2
-      elif [ "$BKIT_CLOUD_ALLOWLIST_FINGERPRINT" != "$EXPECTED_FP" ]; then
-        echo "[cloud-setup] WARNING: the dashboard network allowlist is stale: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is $BKIT_CLOUD_ALLOWLIST_FINGERPRINT, repo expects $EXPECTED_FP. $FP_REFRESH" >&2
-      fi
-    fi
-  fi
-fi
-
 echo "cloud setup done: node $(node --version), $(vale --version), $(gh --version | head -1), jq $(jq --version), pnpm $(pnpm -v)${BKIT_UNAVAILABLE:+ — UNAVAILABLE: $BKIT_UNAVAILABLE (see .bkit/.unavailable)}"
 ```
 
-Leave **Start skill** as it is. bkit does not use it.
+Leave **Start skill** as it is.
 
 ## 4 · Network access
 
-@@CODEX_NETWORK@@
+Under **Network access**, turn **Allow unrestricted internet access** on, which lets a task reach any
+domain.
 
 **Limit Git access to selected repositories** is optional. With it on, `git` and `gh` reach only
 the repos you selected, and `gh` cannot search across repositories.
 
 ## 5 · Environment variables
 
-Select **Manage** beside **Environment variables**, paste the block into **Paste your .env or
-type a key**, then select **Save**.
+1. Select **Manage** beside **Environment variables**, paste this line into **Paste your .env or type
+   a key**, then select **Save**. It is not a key. Without it, a Node program that downloads
+   something itself skips Codex's internet proxy and fails.
+
+   ```dotenv
+   NODE_USE_ENV_PROXY=1
+   ```
+
+2. Add the keys the same way.
 
 @@CLOUD_ENV_VARS@@
 
 ### Notes
 
 @@CLOUD_ENV_NOTES@@
-
-- Put every key under **Environment variables**, not under **HTTP secrets**. A program sees only
-  a placeholder for an HTTP secret (the docs also call it a network secret), so a program that
-  reads the token itself fails, as `gh auth login --with-token` does.
+- Do not put these keys under **HTTP secrets**, which the docs also call network secrets. A program
+  that reads the token itself, such as `gh auth login --with-token`, gets only a placeholder.
 - To reuse one token in several repos, save it once under **Settings** > **Codex Cloud** >
   **Personal vault**, and choose the environments under **Applies to**.
-- The permissions that `BKIT_GH_TOKEN` needs are in `.bkit/cloud.md` § `BKIT_GH_TOKEN` — token
-  permissions.
 
 ## 6 · Run the script and publish
 
-Publishing saves a copy of the setup machine, and every new task starts from that copy, so
-the script must succeed on that machine before you publish.
+Every new task starts from a copy of the machine that you publish, so the script must succeed on
+that machine first.
 
 1. Select **Save** on the settings page.
-2. Select **Continue setup** in the environment's **…** menu. A chat opens with the saved settings.
-   Its machine needs about a minute to start.
+2. Select **Continue setup** in the environment's **…** menu. A chat opens, and its machine needs
+   about a minute to start.
 3. Paste this message into that chat:
 
    ```text
@@ -135,26 +114,24 @@ the script must succeed on that machine before you publish.
 5. Open the chat's **Cloud environment** panel and check that the **Install script** field still
    holds the script from § 3. If you change a setting there, select **Apply to this chat**, and run
    the script again.
-6. Select **Save for future chats**. This publishes the environment, and it can also be named
-   **Save and publish**. Wait for **Environment published**.
+6. Select **Save for future chats**, which can also be named **Save and publish**. Wait for
+   **Environment published**.
 
 ## 7 · Environment ID
 
-A script starts a task in this environment by its ID. Without `--env`, the task does not use
-this environment.
+A script starts a task in this environment by its ID. Without `--env`, the task does not use this
+environment.
 
 ```bash
 codex exec --cloud --env {ID} "Run node --version and show me the output."
 ```
 
-Open the environment's settings (**…** > **Edit**). The ID is the `configId` value in the browser's
-address, in the form `{letters and digits}~asenvcfg_{letters and digits}`. The address shows the `~`
-as `%7E`: write `~`. `CODEX_ENVIRONMENT_ID` on a cloud machine is another ID, which `--env` refuses.
-
-Prove the ID with the command above: it must print the Node version that § 8 lists.
-
-Record the proved ID as `bkit.cloud.environments.codex` in `package.json`, the one place for it in
-this repo. The ID is not a secret.
+1. Open the environment's settings (**…** > **Edit**). The ID is the `configId` value in the browser's
+   address, in the form `{letters and digits}~asenvcfg_{letters and digits}`. The address shows the
+   `~` as `%7E`: write `~`. Do not use `CODEX_ENVIRONMENT_ID` from a cloud machine, which `--env`
+   refuses.
+2. Prove the ID with the command above. It must print the Node version that § 8 lists.
+3. Record the ID as `bkit.cloud.environments.codex` in `package.json`. It is not a secret.
 
 ## 8 · Check the environment
 
@@ -163,22 +140,17 @@ that name, point at **Cloud**, and choose this environment. You must do this for
 
 @@CLOUD_FINAL_CHECK@@
 
-Command 7 shows Git's own hook, and command 9 shows bkit's agent hooks. On Codex the first works and
-the second does not (§ 9).
-
 ## 9 · Hooks and guardrails
 
-bkit's agent hooks do not run in Codex Cloud. A cloud task does not run the hooks in a repo's
-`.codex/hooks.json`, and the only file that could force them, under `/etc/codex`, needs root access.
-GateGuard, ReadGuard and the guardrails hook therefore never check a cloud task: review its changes
-as unguarded. The git pre-push hook is installed, and skills (`.agents/skills/bkit-*`, for example
-`$bkit-design`) load.
+bkit's agent hooks do not run in Codex Cloud, because a cloud task ignores the repo's
+`.codex/hooks.json`. No bkit guard checks a cloud task, so review its changes as unguarded. The git
+pre-push hook is installed, and skills (`.agents/skills/bkit-*`, for example `$bkit-design`) load.
 
 ## 10 · Update the environment
 
-After a `bkit upgrade` that changes this file:
+After a `bkit upgrade` that changes this file or the keys file:
 
 1. Open https://chatgpt.com/settings/codex-cloud, and select **Edit** in the environment's **…**
    menu.
-2. Paste the changed blocks again, then run the script and publish as in § 6. Existing tasks keep
-   the old setup, so start a new task.
+2. Paste the changed script or keys again, then run the script and publish as in § 6.
+3. Start a new task. Existing tasks keep the old setup.
diff --git a/.bkit/shared/.cursor/bkit-cloud.md b/.bkit/shared/.cursor/bkit-cloud.md
index b9426b5ea..e1e774ce7 100644
--- a/.bkit/shared/.cursor/bkit-cloud.md
+++ b/.bkit/shared/.cursor/bkit-cloud.md
@@ -1,85 +1,88 @@
-<!-- GENERATED by `bkit install --cursor` — do NOT edit or commit. Regenerated every install/upgrade; holds resolved secrets and is gitignored. Reference: .bkit/cloud.md -->
+<!-- GENERATED by `bkit install --cursor`, and again by every install and upgrade — do not edit or commit. Reference: .bkit/cloud.md -->
 
 # Cursor Cloud Agent Environment — {{PROJECT_NAME}}
 
-> 🔐 **CONTAINS REAL SECRETS**, resolved from this repo's `.envrc`. This file is
-> gitignored and holds live tokens — never commit or share it. The values only
-> leave your machine when you paste them into Cursor's dashboard.
->
-> Regenerated on every `bkit install` / `bkit upgrade`. Full reference (PAT
-> permissions, tracker dispatch, sharing across repos): `.bkit/cloud.md`.
+> This file holds no keys. They are in `.cursor/.env.bkit-cloud`. NEVER commit or share that file.
 
-This file sets up one Cursor Cloud Agent environment for this repo, with the same tools as the
-Claude and Codex environments. Work through the sections in order. Cursor's docs call the product
-Grok Build, and its dashboard is on `cursor.com`. A Cloud Agent cannot see your local direnv, your
-user-level pnpm token or your GitHub Actions secrets.
+These steps set up one Cursor Cloud Agent environment for this repo. Do the sections in order.
+Cursor's docs call the product Grok Build.
+
+@@CLOUD_AGENT_ROUTE@@
 
 ## 1 · Commit the two setup files
 
-Cursor builds the machine from two files in the repo, so there is no script to paste:
+Cursor builds the machine from two files on the repo's default branch, so there is no script to
+paste:
 
-- `.cursor/Dockerfile` installs the pinned tools: Node, vale, gh, jq, python3 and pnpm.
-- `.cursor/environment.json` names that Dockerfile and the `install` command, which marks the
-  machine as a Cursor cloud session and installs the repo's dependencies.
+- `.cursor/Dockerfile` installs the pinned tools.
+- `.cursor/environment.json` names that Dockerfile and the `install` command, which installs the
+  repo's dependencies.
 
-Both must be on the repo's default branch, because Cursor reads them there. If one is missing,
-copy it from `.bkit/templates/.cursor/`, then commit and push it. In the Dockerfile, keep the
-`bkit toolchain` section as it is and make your own changes outside it.
+1. If a file is missing there, copy it from `.bkit/templates/.cursor/`, then commit and push it.
+2. Make your own changes to the Dockerfile outside its `bkit toolchain` section.
 
 ## 2 · Create the environment
 
 Create exactly one saved environment for this repo. A request that starts an agent on a branch
-cannot also name the environment, so Cursor picks one itself: a personal environment first, then
-a team one. A second environment makes that pick a guess.
+cannot name the environment, so with a second one Cursor has to guess.
 
-1. Open https://cursor.com/dashboard/cloud-agents and select **Environments**. If it already lists an environment for this
-   repo, open that one. Else, select **New environment** and choose this repo.
+1. Open https://cursor.com/dashboard/cloud-agents and select **Environments**.
+   - **If** it lists an environment for this repo → open that one.
+   - **Else** → select **New environment** and choose this repo.
 2. Do not select **Start agent**. That lets an agent write a setup of its own.
 3. Name the environment **{{PROJECT_NAME}}**.
 4. Set **environment.json location** to this repo's `.cursor/environment.json`. A new environment
    starts with **None (skip environment.json)**, which ignores both files from § 1.
 5. Save. Saving starts a Build, which is Cursor's word for preparing the machine.
 
-With that file selected, the dashboard's build settings are read-only. To change the setup, commit
-a change to the file.
+To change the setup later, commit a change to a file from § 1. The dashboard's build settings are
+read-only.
 
 ## 3 · Network access
 
-@@CURSOR_NETWORK@@
+Cursor has one network setting for your whole account. It applies to every Cloud Agent you start, in
+every repo.
+
+1. On https://cursor.com/dashboard/cloud-agents, select **Permissions**, then find **Network
+   access**.
+2. Choose **Allow all sites**, which lets an agent reach any domain. If a team admin has locked the
+   setting, ask the admin to choose it.
+
+bkit's guard refuses the first `curl` or `wget` to a domain that is not in `.bkit/allowlist.json`,
+and the same command then runs. To add a domain, declare it in `allowed-domains` in
+`.agents/context.md`, then run `bkit upgrade`.
 @@CURSOR_CONTEXT_FETCH@@
 ## 4 · Secrets
 
 1. On https://cursor.com/dashboard/cloud-agents, select **Secrets**, then **New secret**.
-2. Paste the whole block into the **Name** field. Cursor splits it into one secret per line.
+2. Paste the lines into the **Name** field. Cursor splits them into one secret per line.
 3. Keep the type **Runtime secret**. Programs read it as an environment variable, and Cursor hides
    its value from logs.
 4. Under **Apply to**, choose this repo. The default, **All repositories**, gives these keys to the
    agents of every repo.
-5. Select **Save secrets**. Cursor never shows the values again.
+5. Select **Save secrets**.
+6. Check that the **Secrets** tab lists every name you pasted for this repo.
 
 @@CLOUD_ENV_VARS@@
 
 ### Notes
 
 @@CLOUD_ENV_NOTES@@
-
-- The **Secrets** tab lists each secret's name and the repos that get it. Check there that every
-  name in the block is listed for this repo.
-- Do not use the type **HTTP secret** for these keys. Programs on the machine see only a
-  placeholder for it, so `gh auth login --with-token` fails.
-- Cursor sets `GITHUB_ISSUE_ID` (GitHub tracker) or `LINEAR_ISSUE_ID` (Linear tracker) itself in
-  each session. Do not add them here.
-- The permissions that `BKIT_GH_TOKEN` needs are in `.bkit/cloud.md` § `BKIT_GH_TOKEN` — token
-  permissions.
+- Do not use the type **HTTP secret** for these keys. A program that reads the token itself, such as
+  `gh auth login --with-token`, gets only a placeholder.
+- Do not add `GITHUB_ISSUE_ID` or `LINEAR_ISSUE_ID`. Cursor sets the one for your tracker in each
+  session.
 
 ## 5 · Wait for a good Build
 
-1. Open the environment and find **Builds** on its page. Changing a secret starts another Build, so look at the
-   newest one.
-2. Wait until that Build has succeeded and is the active Build. Agents start from the active
-   Build. Until the first one succeeds, they start on a machine without this setup.
-3. If the Build failed, open it, read its log, fix the cause, then select **Trigger build** and turn
-   off **Draft build**, which is on by default. Agents do not use a draft until someone promotes it.
+1. Open the environment and find **Builds** on its page. Look at the newest one, because changing a
+   secret starts another Build.
+2. Wait until that Build has succeeded and is the active Build. Agents start from the active Build.
+   Until the first one succeeds, they start on a machine without this setup.
+3. If the Build failed:
+   - Open it, read its log and fix the cause.
+   - Select **Trigger build** and turn off **Draft build**, which is on by default. Agents do not
+     use a draft until someone promotes it.
 
 ## 6 · Check the environment
 
@@ -93,26 +96,20 @@ Two more checks apply to Cursor:
 - `pnpm exec bkit runtime detect --fid=check` prints `runtime: CLOUD_CURSOR`. If it prints `LOCAL`,
   compare your `.cursor/environment.json` with `.bkit/templates/.cursor/environment.json`.
 
-The `/bkit-*` commands and bkit's subagents load from the committed `.cursor/` folder and
-need no setup.
-
 ## 7 · Environment ID
 
 Open the environment in the dashboard. The ID is the last part of the address:
 `https://cursor.com/dashboard/cloud-agents/environments/{ID}`.
 
-Record the ID as `bkit.cloud.environments.cursor` in `package.json`, the one place for it in this
-repo. The ID is not a secret.
+Record the ID as `bkit.cloud.environments.cursor` in `package.json`. It is not a secret.
 
 ## 8 · Update the environment
 
-After a `bkit upgrade` that changes this file, or a change to one of the two files in § 1:
+After a `bkit upgrade` that changes this file or the keys file, or a change to a file from § 1:
 
-1. Commit and push the changed files to the default branch.
-2. Change the secrets and the network list that differ.
+1. Commit and push the changed files from § 1 to the default branch.
+2. Change the secrets that differ.
 3. Select **Trigger build** on the environment's page, turn off **Draft build**, and wait as in § 5.
 
----
-
-Starting an agent from the tracker (a GitHub label, or `@cursor` in Linear) and sharing keys across
-repos are in `.bkit/cloud.md` § Cursor Cloud Agents.
+To start an agent from the tracker (a GitHub label, or `@cursor` in Linear) or share keys across
+repos, see `.bkit/cloud.md` § Cursor Cloud Agents.
diff --git a/.bkit/shared/gitignore b/.bkit/shared/gitignore
index 743357fa4..cbb37fe98 100644
--- a/.bkit/shared/gitignore
+++ b/.bkit/shared/gitignore
@@ -61,12 +61,17 @@ docs/plans/*/logs/**/.rebase-failed
 # Claude Code /schedule daemon lock
 .claude/scheduled_tasks.lock
 
-# Cloud setup docs — `bkit install` inlines resolved .envrc secrets; never commit.
-# One per host: .claude/bkit-cloud.md (Claude Code web), .cursor/bkit-cloud.md (Cursor Cloud Agents), .codex/bkit-cloud.md (Codex Cloud), .agents/plugins/bkit/bkit-cloud.md (Antigravity Remote Agents)
+# Cloud setup — `bkit install` writes a guide and a keys file per host, for this machine only.
+# `.env.bkit-cloud` holds live keys from the env files `.envrc` loads; never commit.
+# .claude (Claude Code web), .cursor (Cursor Cloud Agents), .codex (Codex Cloud), .agents/plugins/bkit (Antigravity Remote Agents)
 .claude/bkit-cloud.md
+.claude/.env.bkit-cloud
 .cursor/bkit-cloud.md
+.cursor/.env.bkit-cloud
 .codex/bkit-cloud.md
+.codex/.env.bkit-cloud
 .agents/plugins/bkit/bkit-cloud.md
+.agents/plugins/bkit/.env.bkit-cloud
 
 # Claude native worktrees (isolation:worktree / EnterWorktree) — transient full-tree
 # copies; ignore or bkit:slop:delta double-counts the checkout
diff --git a/.bkit/stats.jsonl b/.bkit/stats.jsonl
index fb12a700b..7a4a44c1a 100644
--- a/.bkit/stats.jsonl
+++ b/.bkit/stats.jsonl
@@ -1158,3 +1158,7 @@
 {"schema":3,"ts":1798584081833,"kind":"compliance","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Compliance rule skip-ci-not-head recorded verdict pass for build.","run":{"parentSha":"605990dfc2f81d1f6e6774cdf461392a7059d1cc"},"rule":{"id":"skip-ci-not-head","verdict":"pass"}}
 {"schema":3,"ts":1798584083869,"kind":"counter","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Workflow build close recorded counter BUILD_ATTEMPT=1.","run":{"parentSha":"605990dfc2f81d1f6e6774cdf461392a7059d1cc"},"counter":{"name":"BUILD_ATTEMPT","value":1,"source":"shell-bus"}}
 {"schema":3,"ts":1798584083870,"kind":"outcome","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Workflow build close ended held at 605990dfc2f81d1f6e6774cdf461392a7059d1cc.","run":{"parentSha":"605990dfc2f81d1f6e6774cdf461392a7059d1cc"},"time":{"start":1798550952000,"end":1798584081000,"totalMinutes":552.2,"split":{"agentWork":114.7,"tests":67.1,"lockWait":12.5,"ownerWait":1.3,"idle":356.6},"activeSpans":[[1798550952000,1798551113000],[1798551190000,1798555299748],[1798555770193,1798555916280],[1798556226846,1798558193330],[1798559071837,1798559278352],[1798561825792,1798561835034],[1798565129820,1798565130049],[1798574409732,1798574463000],[1798578001649,1798578014148],[1798579092006,1798584081000]]},"ending":"held","publish":false,"lines":{"total":{"added":33,"deleted":2,"changed":35,"files":3},"code":{"added":2,"deleted":2,"files":2},"tests":{"added":31,"deleted":0,"files":1},"docs":{"added":0,"deleted":0,"files":0},"merges":1},"steps":{"total":{"n":25,"totalMinutes":113.3,"split":{"agentWork":29.1,"tests":64.3,"lockWait":12.4,"ownerWait":0,"idle":7.5}},"byStep":{"build-start-workflow":{"n":2,"totalMinutes":0.2,"split":{"agentWork":0.2,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-worktree-setup":{"n":2,"totalMinutes":0,"split":{"agentWork":0,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-branch-sync":{"n":1,"totalMinutes":0.1,"split":{"agentWork":0.1,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-convert":{"n":1,"totalMinutes":2,"split":{"agentWork":2,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-decision":{"n":2,"totalMinutes":0.6,"split":{"agentWork":0.6,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-current":{"n":1,"totalMinutes":0.2,"split":{"agentWork":0.2,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-install-skills":{"n":1,"totalMinutes":0.5,"split":{"agentWork":0.5,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-group-start":{"n":1,"totalMinutes":0.1,"split":{"agentWork":0.1,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-tests":{"n":1,"totalMinutes":0.8,"split":{"agentWork":0.8,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-tests-red":{"n":1,"totalMinutes":0.1,"split":{"agentWork":0.1,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-tasks":{"n":1,"totalMinutes":20.5,"split":{"agentWork":4.5,"tests":16,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-verify":{"n":1,"totalMinutes":1.3,"split":{"agentWork":1.3,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-verify-holistic":{"n":1,"totalMinutes":1.3,"split":{"agentWork":1.3,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-holistic-gate":{"n":2,"totalMinutes":15.2,"split":{"agentWork":0.7,"tests":14.5,"lockWait":0,"ownerWait":0,"idle":0}},"build-challenge":{"n":1,"totalMinutes":2.9,"split":{"agentWork":2.9,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-run-tests":{"n":2,"totalMinutes":47.2,"split":{"agentWork":1,"tests":33.8,"lockWait":12.4,"ownerWait":0,"idle":0}},"build-failure-diagnose":{"n":1,"totalMinutes":9.8,"split":{"agentWork":2.3,"tests":0,"lockWait":0,"ownerWait":0,"idle":7.5}},"build-failure-remediate":{"n":1,"totalMinutes":6.7,"split":{"agentWork":6.7,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-summary":{"n":1,"totalMinutes":0.4,"split":{"agentWork":0.4,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-close-workflow":{"n":1,"totalMinutes":3.4,"split":{"agentWork":3.4,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}}}},"ledgers":{"deferrals":{"repo":1041,"added":3},"failures":{"repo":477,"added":4},"friction":{"added":2}},"plan":{"source":"converted","total":{"tasks":1,"kb":9},"groups":[{"tasks":[{"tests":1,"testFiles":1}]}]},"build":{"verify":[{"group":1,"attempt":1,"verdict":"PASS","failures":0}],"gapsRemediate":[],"holistic":{"verdict":"PASS","failures":0},"challenge":{"verdict":"CONCERNS","findings":{"total":1,"CRITICAL":0,"HIGH":0,"MEDIUM":0,"LOW":1},"gate":{"size":"small","linesChanged":46,"filesChanged":5,"skipped":true}},"redTests":1,"planReviewed":true},"testsLock":{"slots":2,"heldMinutes":64.3,"waitMinutes":12.5,"giveUps":0},"context":{"host":"claude-code","byAgent":{"orchestrator":{"peak":366993,"runs":1},"bkit-build-challenge-2":{"peak":138972,"runs":2},"bkit-build-challenge-1":{"peak":179279,"runs":2},"bkit-build-install-skills":{"peak":68473,"runs":2},"bkit-build-plan-tests":{"peak":177249,"runs":4},"bkit-build-plan-verify":{"peak":104395,"runs":6},"bkit-build-plan-tasks":{"peak":199853,"runs":5},"bkit-build-plan-convert":{"peak":175463,"runs":3},"general-purpose":{"peak":62410,"runs":1},"bkit-ship-deferred-sweep":{"peak":120572,"runs":1},"bkit-debug-failure-remediate":{"peak":68493,"runs":1},"issue-1272":{"peak":212555,"runs":1},"issue-1318":{"peak":231180,"runs":1},"issue-1367-b":{"peak":295733,"runs":1},"issue-1367-c":{"peak":323143,"runs":1},"issue-1374":{"peak":171369,"runs":1},"issue-1395":{"peak":206189,"runs":1},"review-1318":{"peak":132964,"runs":1},"review-1320":{"peak":170004,"runs":1},"review-1320-b":{"peak":143249,"runs":1},"review-1367-b":{"peak":138708,"runs":1},"review-1367":{"peak":136043,"runs":1},"review-1383":{"peak":179134,"runs":1}}},"models":[{"role":"main","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":null,"source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-install-skills","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"high","agent":"bkit-build-plan-convert","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-install-skills","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"general-purpose","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-ship-deferred-sweep","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-debug-failure-remediate","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"high","agent":"bkit-build-plan-convert","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"high","agent":"bkit-build-plan-convert","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1272","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1318","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1367-b","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1367-c","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1374","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1395","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1318","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1320","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1320-b","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1367-b","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1367","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1383","source":"read"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"main","host":"claude-code","model":null,"effort":null,"agent":null,"source":"read"}]}
+{"schema":3,"ts":1798587407117,"kind":"compliance","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Compliance rule no-mirror-edit recorded verdict pass for build.","run":{"parentSha":"e24eb91371fea60a938f619079de26f5560dcedd"},"rule":{"id":"no-mirror-edit","verdict":"pass"}}
+{"schema":3,"ts":1798587407119,"kind":"compliance","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Compliance rule skip-ci-not-head recorded verdict pass for build.","run":{"parentSha":"e24eb91371fea60a938f619079de26f5560dcedd"},"rule":{"id":"skip-ci-not-head","verdict":"pass"}}
+{"schema":3,"ts":1798587413499,"kind":"counter","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Workflow build close recorded counter BUILD_ATTEMPT=1.","run":{"parentSha":"e24eb91371fea60a938f619079de26f5560dcedd"},"counter":{"name":"BUILD_ATTEMPT","value":1,"source":"shell-bus"}}
+{"schema":3,"ts":1798587413501,"kind":"outcome","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Workflow build close ended held at e24eb91371fea60a938f619079de26f5560dcedd.","run":{"parentSha":"e24eb91371fea60a938f619079de26f5560dcedd"},"time":{"start":1798551738000,"end":1798587407000,"totalMinutes":594.5,"split":{"agentWork":159.3,"tests":64.4,"lockWait":13.2,"ownerWait":1,"idle":356.6},"activeSpans":[[1798551738000,1798552000000],[1798552060000,1798555299748],[1798555770193,1798555916280],[1798556226846,1798558193330],[1798559071837,1798559278352],[1798561825792,1798561835034],[1798565129820,1798565130049],[1798574409732,1798574463000],[1798578001649,1798578014148],[1798579092006,1798587407000]]},"ending":"held","publish":false,"lines":{"total":{"added":96,"deleted":28,"changed":124,"files":23},"code":{"added":9,"deleted":12,"files":10},"tests":{"added":76,"deleted":5,"files":4},"docs":{"added":11,"deleted":11,"files":9},"merges":1},"steps":{"total":{"n":35,"totalMinutes":137.1,"split":{"agentWork":58.4,"tests":64.5,"lockWait":13.2,"ownerWait":1,"idle":0}},"byStep":{"build-start-workflow":{"n":2,"totalMinutes":0.2,"split":{"agentWork":0.2,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-worktree-setup":{"n":2,"totalMinutes":0,"split":{"agentWork":0,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-branch-sync":{"n":1,"totalMinutes":0.1,"split":{"agentWork":0.1,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-convert":{"n":1,"totalMinutes":3.9,"split":{"agentWork":3.9,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-decision":{"n":2,"totalMinutes":1.8,"split":{"agentWork":0.8,"tests":0,"lockWait":0,"ownerWait":1,"idle":0}},"build-plan-current":{"n":1,"totalMinutes":1.9,"split":{"agentWork":1.9,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-install-skills":{"n":1,"totalMinutes":1.4,"split":{"agentWork":1.4,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-group-start":{"n":3,"totalMinutes":5.3,"split":{"agentWork":5.3,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-tests":{"n":3,"totalMinutes":3.1,"split":{"agentWork":3.1,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-tests-red":{"n":3,"totalMinutes":0.3,"split":{"agentWork":0.2,"tests":0.1,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-tasks":{"n":3,"totalMinutes":35.2,"split":{"agentWork":14.8,"tests":20.4,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-verify":{"n":3,"totalMinutes":5.2,"split":{"agentWork":5.1,"tests":0.1,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-verify-holistic":{"n":2,"totalMinutes":7.9,"split":{"agentWork":7.9,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-holistic-gate":{"n":2,"totalMinutes":7.5,"split":{"agentWork":0.6,"tests":6.9,"lockWait":0,"ownerWait":0,"idle":0}},"build-challenge":{"n":2,"totalMinutes":11.6,"split":{"agentWork":11.6,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-group-gate":{"n":1,"totalMinutes":1.8,"split":{"agentWork":0.3,"tests":1.5,"lockWait":0,"ownerWait":0,"idle":0}},"build-run-tests":{"n":1,"totalMinutes":47.9,"split":{"agentWork":0.6,"tests":34.1,"lockWait":13.2,"ownerWait":0,"idle":0}},"build-summary":{"n":1,"totalMinutes":1.8,"split":{"agentWork":0.4,"tests":1.4,"lockWait":0,"ownerWait":0,"idle":0}},"build-close-workflow":{"n":1,"totalMinutes":0.2,"split":{"agentWork":0.2,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}}}},"ledgers":{"deferrals":{"repo":1047,"added":9},"failures":{"repo":479,"added":6},"friction":{"added":2}},"plan":{"source":"converted","total":{"tasks":4,"kb":18},"groups":[{"tasks":[{"tests":2,"testFiles":2},{"tests":0,"testFiles":0}]},{"tasks":[{"tests":1,"testFiles":1}]},{"tasks":[{"tests":1,"testFiles":1}]}]},"build":{"verify":[{"group":1,"attempt":1,"verdict":"PASS","failures":0},{"group":2,"attempt":1,"verdict":"PASS","failures":0},{"group":3,"attempt":1,"verdict":"PASS","failures":0}],"gapsRemediate":[],"holistic":{"verdict":"PASS","failures":0},"challenge":{"verdict":"CONCERNS","findings":{"total":7,"CRITICAL":0,"HIGH":0,"MEDIUM":1,"LOW":6},"gate":{"size":"large","linesChanged":153,"filesChanged":25,"skipped":false}},"redTests":3,"planReviewed":true},"testsLock":{"slots":2,"heldMinutes":62.9,"waitMinutes":13.2,"giveUps":0},"context":{"host":"claude-code","byAgent":{"orchestrator":{"peak":366993,"runs":1},"bkit-build-challenge-2":{"peak":163137,"runs":3},"bkit-build-plan-verify":{"peak":121062,"runs":8},"bkit-build-challenge-1":{"peak":204872,"runs":3},"bkit-build-install-skills":{"peak":68473,"runs":2},"bkit-build-plan-tests":{"peak":177249,"runs":4},"bkit-build-plan-tasks":{"peak":199853,"runs":5},"bkit-build-plan-convert":{"peak":175463,"runs":3},"general-purpose":{"peak":62410,"runs":1},"bkit-ship-deferred-sweep":{"peak":120572,"runs":1},"bkit-debug-failure-remediate":{"peak":68493,"runs":1},"issue-1272":{"peak":282585,"runs":1},"issue-1318":{"peak":246816,"runs":1},"issue-1320":{"peak":208324,"runs":1},"issue-1367-b":{"peak":295733,"runs":1},"issue-1367-c":{"peak":366977,"runs":1},"issue-1374":{"peak":171369,"runs":1},"issue-1395":{"peak":222908,"runs":1},"review-1318":{"peak":132964,"runs":1},"review-1320":{"peak":170004,"runs":1},"review-1320-b":{"peak":143249,"runs":1},"review-1367-b":{"peak":138708,"runs":1},"review-1367":{"peak":136043,"runs":1},"review-1367-c":{"peak":146519,"runs":1},"review-1383":{"peak":179134,"runs":1},"review-1399":{"peak":164684,"runs":1}}},"models":[{"role":"main","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":null,"source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-install-skills","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"high","agent":"bkit-build-plan-convert","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-install-skills","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"general-purpose","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-ship-deferred-sweep","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-debug-failure-remediate","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"high","agent":"bkit-build-plan-convert","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"high","agent":"bkit-build-plan-convert","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1272","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1318","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1320","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1367-b","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1367-c","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1374","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1395","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1318","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1320","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1320-b","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1367-b","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1367","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1367-c","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1383","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1399","source":"read"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"main","host":"claude-code","model":null,"effort":null,"agent":null,"source":"read"}]}
diff --git a/.bkit/templates.md b/.bkit/templates.md
index 8a9aff424..67e23a556 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -81,7 +81,7 @@ The adoption order of the tool templates is the `bkit tips` order; for the proje
 | Changed-files gate | `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` | `scripts/ci/bkit-gate-changed.mjs` | that file, adapted to your stack |
 | Local test sleep prevention | `.bkit/templates/scripts/ci/bkit-test-awake.mjs`, `bkit-test-awake.test.mjs` | `scripts/ci/` | both files |
 | Context-fetch blocks | `.bkit/templates/context/bkit-<provider>.md` | below `<!-- bkit:end -->` in `.agents/context.md` | the blocks you use |
-| Cloud SessionStart hook | `.bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh` | `.claude/hooks/bkit-cloud-bootstrap.sh` | that file; it compares `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` with `.bkit/allowlist.json` and warns on a mismatch, and `bkit check` raises `cloud-bootstrap-fingerprint-missing` for a copy that never reads the variable |
+| Cloud SessionStart hook | `.bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh` | `.claude/hooks/bkit-cloud-bootstrap.sh` | that file |
 
 Placeholders: the copies keep them raw, so replace each one in your copy:
 
@@ -469,7 +469,7 @@ Set `lint` to the value in § Gate tool scripts.
 
 ## direnv — `.envrc`
 
-It loads `.bkit/.env` on `cd`, so local sessions see `BKIT_GH_TOKEN` and the tracker keys. bkit reads your `.envrc` (its `dotenv*` and `unset` lines, never executed) to fill the env block of every generated `bkit-cloud.md` (`.bkit/cloud.md` § Generated setup files). Preflight's direnv advisories key on it. Reference: https://direnv.net/docs/installation.html.
+It loads `.bkit/.env` on `cd`, so local sessions see `BKIT_GH_TOKEN` and the tracker keys. bkit reads your `.envrc` (its `dotenv*` and `unset` lines, never executed) to fill the keys file beside every generated `bkit-cloud.md` (`.bkit/cloud.md` § Generated setup files). Preflight's direnv advisories key on it. Reference: https://direnv.net/docs/installation.html.
 
 ```bash
 brew install direnv     # then add the shell hook from the link
@@ -478,7 +478,7 @@ direnv allow
 
 - Adapt: add one `dotenv_if_exists <path>` line per extra env file.
 - The pre-push hook loads `.envrc` itself on push (§ Git hooks — Husky), so an agent's shell that never loaded it still pushes with it. Run `direnv allow .` once per folder, or the push blocks.
-- `unset` the keys that must stay out of the shell. They are dropped from the cloud env blocks too.
+- `unset` the keys that must stay out of the shell. They are left out of the cloud keys files too.
 
 ## Launchd GUI environment — tokens for Dock-launched apps
 
@@ -530,7 +530,7 @@ These are the editor defaults (`settings.json`: prettier format-on-save, extensi
 
 - `Dockerfile`: the `bkit toolchain` section installs what bkit's workflows use (git, jq, python3, pinned and sha256-checked gh and Vale, corepack-pinned pnpm). Node 24 is installed outside it from a sha256-checked nodejs.org tarball, and the final section switches to the non-root `ubuntu` user and links the pinned Node into `~/.local/bin`, ahead of Cursor's own Node. Adapt `FROM`, the Node version and any root-only repo extras above that `USER` line.
 - `environment.json` `install`: writes `.bkit/.runtime-cursor`, which marks the machine as a Cursor cloud session for `bkit runtime detect`, then runs `pnpm install --frozen-lockfile`, `vale sync` when `.vale.ini` exists, and `bkit context provision`.
-- Dashboard steps and secrets: `.cursor/bkit-cloud.md`.
+- Dashboard steps: `.cursor/bkit-cloud.md`. The secrets are in `.cursor/.env.bkit-cloud`.
 - Traps:
   - The corepack pnpm pin must match `packageManager`.
   - Keep the `bkit toolchain` section as shipped, so the template diff on upgrade stays readable.
diff --git a/.bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh b/.bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
index 874607d98..d84687023 100755
--- a/.bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
+++ b/.bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
@@ -18,8 +18,6 @@
 #
 # The `bkit baseline install` section below is bkit's starting point; the whole
 # file is yours now — add your own steps anywhere (examples at the bottom).
-# Customise: the BKIT_CLOUD_ALLOWLIST_FINGERPRINT block compares the pasted network
-# allowlist's fingerprint with .bkit/allowlist.json; keep it or compare your own way.
 
 set -euo pipefail
 
@@ -56,31 +54,6 @@ if [ "${CLAUDE_CODE_REMOTE:-}" = "true" ] && command -v jq >/dev/null 2>&1; then
   fi
 fi
 
-# Allowlist fingerprint compare. The operator pastes the network allowlist from
-# .claude/bkit-cloud.md into the cloud dashboard and copies its fingerprint into the
-# BKIT_CLOUD_ALLOWLIST_FINGERPRINT env var. This compares that value with the
-# `fingerprint` in .bkit/allowlist.json. A match is an operator assertion only: the
-# deployed dashboard allowlist stays unverified. Every outcome warns or reports and
-# continues; the hook never exits non-zero here.
-# Stdout reaches the session's context (stderr does not), so a warning prints on both.
-fp_warn() { log "$*"; printf '[cloud-bootstrap] %s\n' "$*"; }
-EXPECTED_FP=""
-if command -v jq >/dev/null 2>&1; then
-  EXPECTED_FP=$(jq -r '.fingerprint // empty' .bkit/allowlist.json 2>/dev/null || printf '')
-fi
-FP_REFRESH="Refresh: run 'bkit upgrade', re-paste the list from .claude/bkit-cloud.md section Network access into the cloud environment, then set BKIT_CLOUD_ALLOWLIST_FINGERPRINT to the fingerprint printed there."
-if ! [[ "$EXPECTED_FP" =~ ^[0-9a-f]{8}$ ]]; then
-  fp_warn "WARNING: the expected fingerprint is unavailable (.bkit/allowlist.json has no valid 8-hex fingerprint, is not valid JSON, or jq is missing), so the cloud network allowlist cannot be compared. Fix: run 'bkit upgrade' in the repo and install jq."
-elif [ -z "${BKIT_CLOUD_ALLOWLIST_FINGERPRINT:-}" ]; then
-  fp_warn "WARNING: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is not set, so the cloud network allowlist cannot be checked for staleness. Expected fingerprint: $EXPECTED_FP. $FP_REFRESH"
-elif ! [[ "$BKIT_CLOUD_ALLOWLIST_FINGERPRINT" =~ ^[0-9a-f]{8}$ ]]; then
-  fp_warn "WARNING: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is not an 8-hex fingerprint (value not shown). Expected fingerprint: $EXPECTED_FP. $FP_REFRESH"
-elif [ "$BKIT_CLOUD_ALLOWLIST_FINGERPRINT" != "$EXPECTED_FP" ]; then
-  fp_warn "WARNING: the cloud network allowlist is stale: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is $BKIT_CLOUD_ALLOWLIST_FINGERPRINT, the repo expects $EXPECTED_FP. $FP_REFRESH"
-else
-  log "allowlist fingerprint $EXPECTED_FP: operator-asserted match; the deployed dashboard allowlist is unverified"
-fi
-
 if [ -f pnpm-lock.yaml ] && command -v pnpm >/dev/null 2>&1; then
   log "pnpm install --frozen-lockfile"
   pnpm install --frozen-lockfile --prefer-offline || log "pnpm install failed (non-blocking)"
@@ -181,9 +154,7 @@ fi
 #
 # Docker daemon — PREREQUISITE for any containerised local stack below. Cloud
 # sessions ship the docker CLI but no init system, so nothing starts the daemon
-# for you, and image pulls go through the egress proxy: declare the registry
-# hosts in .agents/context.md § Allowed domains or every pull 403s. Needs
-# root / a privileged container; on a plain host this self-skips.
+# for you. Needs root / a privileged container; on a plain host this self-skips.
 # if command -v dockerd >/dev/null 2>&1 && ! docker info >/dev/null 2>&1; then
 #   log "starting dockerd"
 #   nohup dockerd >/tmp/dockerd.log 2>&1 &
diff --git a/.bkit/templates/.cursor/Dockerfile b/.bkit/templates/.cursor/Dockerfile
index 9a9a78f8f..33909b70f 100644
--- a/.bkit/templates/.cursor/Dockerfile
+++ b/.bkit/templates/.cursor/Dockerfile
@@ -16,7 +16,7 @@
 FROM ubuntu:26.04@sha256:2260313b31c8c011cd2eebe728008efac1b3982be73eb71348ea2648d2c0e09b
 
 # --- Consumer-owned: base system + Node ------------------------------------
-# bkit's toolchain assumes curl, ca-certificates, and Node >=24 are on PATH
+# bkit's toolchain assumes curl, ca-certificates, and Node >=24.22.0 are on PATH
 # before the bkit toolchain section runs. Pin Node to match your repo's `engines.node`.
 # apt packages here and below carry no version: they track the pinned base release,
 # security updates included. `pkg=<version>` pins break rebuilds once Ubuntu drops
diff --git a/.bkit/templates/.cursor/environment.json b/.bkit/templates/.cursor/environment.json
index b20a9c02a..5ff9f42bb 100644
--- a/.bkit/templates/.cursor/environment.json
+++ b/.bkit/templates/.cursor/environment.json
@@ -2,5 +2,5 @@
   "build": {
     "dockerfile": "Dockerfile"
   },
-  "install": "printf 'CLOUD_CURSOR\\n' > .bkit/.runtime-cursor && pnpm install --frozen-lockfile && ([ ! -f .vale.ini ] || vale sync) && pnpm exec bkit context provision"
+  "install": "export PATH=\"/usr/local/bin:$PATH\" && printf 'CLOUD_CURSOR\\n' > .bkit/.runtime-cursor && pnpm install --frozen-lockfile && ([ ! -f .vale.ini ] || vale sync) && pnpm exec bkit context provision"
 }
diff --git a/.bkit/version b/.bkit/version
index 8a8f784ab..5372a1ef2 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -7,7 +7,7 @@
     "CLAUDE.md": "53037efeae1de1ba570c753ed8ed0e5a772b1914ed676d91315d505022699758",
     ".gitattributes": "dca245fc9d91bf0a6b7266e07c3325b44287adbfe1a9ca36e99785d4b44c1451",
     ".cursor/hooks.json": "4a26679b9c0f65c11a325242ec3f290e4344b070bc1711cb47b86d2ddeb8c371",
-    ".gitignore": "a51c66c7fd9203bff9310e3957ee24ef089d53ced74a671f3415bfdd5855c827",
+    ".gitignore": "4000dc0793f7eb0e09cb2d08245b826ef16e6e5e24c20a3c4dc4855f8f3d26df",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "aa79d27e21d9bd967ea814dd45ae846f3ca6a7564b07f9bcde050438b0805e31",
     ".opencode/opencode.json": "f88f7d9b018d44d34d4f86952dd1db6a048f576a3a1a4e34ea88ab320f8e116f",
@@ -202,17 +202,17 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "154717bb29bc95849cafc00af1feeedc2a55c976c9b0a90f8f696fe0f8d7dff8",
     "docs/templates/bkit-audit-agents.md": "63f5fcb5d97cc0dac3d100c19a71f8bb36f18831066496c93b00fbe4bc1ec1f2",
     "docs/templates/bkit-audit-prompts.md": "2f316714845436e66f539071eeee011eafbb0869039371a5f7821cd5a8a25d40",
-    ".bkit/templates.md": "bca192e63dc8e0f5af45b50df6257fa769e3177bd3c224dfa6529bb19faf1ebe",
+    ".bkit/templates.md": "ac00599f6af4da72e73a09a7ec49baf7b9fc42b1e221717443714599f6c38ee8",
     "docs/templates/bkit-audit-adoption.md": "3f734d5ce5d7d763b59c0647bcb4d4c9153f9dc607b4983249b59a26311c448c",
-    ".bkit/cloud.md": "78772b4b5498b1c9a82efcb6a9f81119e6e014848514c439c3f3db4130e7e8a0",
+    ".bkit/cloud.md": "1547cff805dd5dba5c18d7050871def5f74fc18ae184d7d6629bdb122f7612c5",
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "27d6509a30f9ccb8d0005918497c436101297caf6b02fb33fbf2d27c50c66ccf",
-    ".bkit/jsonl.md": "e2f92a6b1c207efa07ca8befed65a64b77553530a0f26e04a4f33fcc9ee341ed",
-    ".bkit/providers.md": "c43add0222dc22fe39ed4f45554bdda7dea0bdfeaf214ca696431f8a9410fd02",
+    ".bkit/jsonl.md": "8513402dc7a9ffc377648c4cdabef93015fafe9858077a24a666d377d2d7d87a",
+    ".bkit/providers.md": "f2c5e5fb6392e9edc1f871cc971c5571ebd38ffecd7ab34beb2c01c261dcb645",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "95621f4b3e208ab4a3f44e02c7f5920bf241eeeaa46713764da6ef4a0f04218d",
-    ".bkit/README.md": "b2a9e14e3313b5f6f4218c4c5e148fa1999d71764e87b6b7d5e3ab33dd98a9df",
+    ".bkit/workflows.md": "c86c0e5b8c71fe4e00df4132e27ead59e6828e4ac1a48866dcc33221bc2f73e4",
+    ".bkit/README.md": "bc452634ab6693d1a8b7165c0671f482c3c2fd76f6894ba3cee5cf6ec96e3084",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
     ".claude/hooks/bkit-guardrails.cjs": "1a7567c4b35e43f41ae71f51ac7bd8f9cd184fa7852d4694541ec1c39f0ef69b",
@@ -221,7 +221,7 @@
     ".codex/hooks/bkit-guardrails.cjs": "612cba911cd8e863a72a7a0a3f57bf6bbe15eeeeafd741c01541d74e507d32aa",
     ".cursor/hooks/bkit-gateguard.cjs": "5b001c98f7dcfcb2e211a03c52987610aadf435d563d3580f136619a7ea11f7d",
     ".cursor/hooks/bkit-guardrails.cjs": "f4ead17cfb8580bc91a176bb288dae238b2a07673cb6e3eb1ef5953ca7586127",
-    ".cursor/hooks/bkit-preflight.sh": "f03da2d96dd157a5002ec30e685d79b9aba11662ca7df72aa905bb52dfec8b8f",
+    ".cursor/hooks/bkit-preflight.sh": "8d2d4ed9a2d8f51af768459e0341dd7633c99361fbe03abd5b8e56fffd9ac51a",
     ".opencode/plugin/bkit-gateguard.js": "2763e9e38aada5710b29a0c8e21474cb51409a1befbe2439d479281268335594",
     ".bkit/LICENSE.md": "fa996a89c7cffc1a2b977076d0a8f90e2bf491ac0d79f57f2ed83ff136ca4e32",
     "GEMINI.md": "47b1beaa6107795a193a3f10cf31a59741742237c833fce774d4df9b43afcd91",
@@ -234,7 +234,7 @@
     ".cursor/agents/bkit-debug-failure-reproduce.md": "7ee9afe309fe3c3a1e0cec178b5186de81baae50b48b2f79003d0885a1012ddc",
     ".opencode/agents/bkit-debug-failure-reproduce.md": "b233380bcddaea7d22b2b8b94808a009147642b0018e74eed9708a1be33b3a0a",
     ".codex/agents/bkit-debug-failure-reproduce.toml": "b5976ee291c1a680aeba8d321254e0c079b84fc0857c89b537b277429e848b53",
-    ".bkit/allowlist.json": "a7bcca1006307208f5abd00c56ecedfa38cb6ed8908c867ee6f8f9f08bfaba8f",
+    ".bkit/allowlist.json": "47f68886cd8488cd0ff0b77ac7bd985b9e33bc0484db2c4cbfca3b84c694fbce",
     ".claude/agents/bkit-utility-update-tracker.md": "02c58c5076f0e211dc1db580f7bb297866a803ce06be225a835cbf93912f8df0",
     ".cursor/agents/bkit-utility-update-tracker.md": "3d9e20f01a63c70d29247442aff9bf8ddbf6a39a0508e79b313e52dd815cf3eb",
     ".opencode/agents/bkit-utility-update-tracker.md": "86ed3b500d5f2b50ffef81cbca13eb5d56a6a50a4b7b51df5b830fb5c6488c39",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 6b97f9c9c..b0a4f1121 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -312,8 +312,8 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `close-transport` | `{type, shape, sha, scanResult, at}` | Close Workflow's own audit-trail entry. `shape` = which close shape ran — `local` (design / plan squash built off `origin/dev` + direct `dev` push), `pr` (design / plan PR squash-merge after the `dev` push was refused), `push` (build / debug direct push to the feature branch); `sha` = the commit landed on `dev`; `scanResult` = `bkit prs scan-body`'s post-close outcome on the landed commit body (subject excluded), transport-agnostic. Not folded. Emitted by `bkit prs transport-row --kind=close`. |
 | `challenge-gate` | `{type, workflow, at, range, linesChanged, filesChanged, size, limit, agents, skipped}` | One build Step 11 size measurement (`bkit challenge gate`), written on every pass: `size` `small` (under `limit` = 300 lines and 10 files, `docs/plans/**` excluded) runs `@bkit-build-challenge-2` alone and sets `skipped`; `large` runs both. Not folded; the summary and the `outcome` row's `build.challenge.gate` read the latest. |
 | `session` | `{type, workflow, at, platform, session?}` | The host and chat running the run: `bkit workflows start` (resume too) writes it when the host or the chat differs from the run's last `session` row, so a resume in another host adds a row. `platform` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` / `unknown`, decided in this order: the one host chat-id variable a session-start hook record confirms (each host's hook writes its host name for its session id into the per-user `bkit-rules-advisory-<uid>` temp dir, which the engine reads through the hooks' own checks, so a dir that is a link, another user's or writable by others, and a record that is a link or a FIFO, count as no record); else the nearest host program among the parent processes, reading only that host's own variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`); else the one host whose variable is set; else `unknown`. `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`), absent when the host sets no chat id. The close reads subagent context and records `outcome.models` (host, model and effort of the main chat and each subagent prompt) from every chat named; the harvest matches chats to runs by it. Step minutes skip it. |
-| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
-| `owner-answer` | `{type, workflow, at, by?}` | The reply to an `owner-pause`, written before anything else. `by` is `owner` or `manager`; a row without it means `owner`. `bkit decisions record --by=manager` writes one with `by` `manager` when it answers an open debug pause. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
+| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. The wait ends at the next `owner-answer`, or the next `decision-answer` by `owner` or `manager` other than an automatic re-run, whichever comes first. Step minutes skip it. |
+| `owner-answer` | `{type, workflow, at, by?}` | The reply to an `owner-pause`, written before anything else. `by` is `owner` or `manager`; a row without it means `owner`. `bkit decisions record --by=manager` writes one with `by` `manager` when it answers an open debug pause. The harvest times each stop from pause to this row or to a `decision-answer` by `owner` or `manager` other than an automatic re-run, whichever comes first (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1` for deciding-step provenance, `2` adding canonical `UNPROVEN` titles) marks strict registration rules; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
 | `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, words?, evidence?, verified?, proofRef?, questionHash?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `verified: true`, `assumed: false` and `proofRef` (`proofId`) for a live-verified manager `workflow:build.test-proof-equivalent` closure, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. An answer to `Q1` of a plan review also carries `questionHash`, the hash of the question shown (`.bkit/jsonl.md` § Directed status rows). A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. When a manager approves a protected-file edit that carries out an earlier owner decision, the row also carries `words` (the owner's exact words) and `evidence` (the decision link or key): `bkit decisions apply --by=manager --words= --evidence=` writes them on a `Fix now` for a `Sensitive files` item, and `bkit decisions record --by=manager` writes a `debug.sensitive-file` row with `by` `manager`, `why` `managed-run` and `assumed` `false`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
diff --git a/.claude/commands/manage.md b/.claude/commands/manage.md
index fac909681..0360f5106 100644
--- a/.claude/commands/manage.md
+++ b/.claude/commands/manage.md
@@ -209,6 +209,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Word each predicted question as a condition with a limit. Anything beyond the limit is a new question.
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
      - Close with one line per build: `should run to landing` or `will probably stop at {point}`. Run the builds with no open question first.
+   - Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`.
    - Post one new comment per issue concerned, never in the status comment. Questions on several issues or the whole run go on the parent.
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
diff --git a/.claude/hooks/bkit-cloud-bootstrap.sh b/.claude/hooks/bkit-cloud-bootstrap.sh
index 874607d98..d84687023 100755
--- a/.claude/hooks/bkit-cloud-bootstrap.sh
+++ b/.claude/hooks/bkit-cloud-bootstrap.sh
@@ -18,8 +18,6 @@
 #
 # The `bkit baseline install` section below is bkit's starting point; the whole
 # file is yours now — add your own steps anywhere (examples at the bottom).
-# Customise: the BKIT_CLOUD_ALLOWLIST_FINGERPRINT block compares the pasted network
-# allowlist's fingerprint with .bkit/allowlist.json; keep it or compare your own way.
 
 set -euo pipefail
 
@@ -56,31 +54,6 @@ if [ "${CLAUDE_CODE_REMOTE:-}" = "true" ] && command -v jq >/dev/null 2>&1; then
   fi
 fi
 
-# Allowlist fingerprint compare. The operator pastes the network allowlist from
-# .claude/bkit-cloud.md into the cloud dashboard and copies its fingerprint into the
-# BKIT_CLOUD_ALLOWLIST_FINGERPRINT env var. This compares that value with the
-# `fingerprint` in .bkit/allowlist.json. A match is an operator assertion only: the
-# deployed dashboard allowlist stays unverified. Every outcome warns or reports and
-# continues; the hook never exits non-zero here.
-# Stdout reaches the session's context (stderr does not), so a warning prints on both.
-fp_warn() { log "$*"; printf '[cloud-bootstrap] %s\n' "$*"; }
-EXPECTED_FP=""
-if command -v jq >/dev/null 2>&1; then
-  EXPECTED_FP=$(jq -r '.fingerprint // empty' .bkit/allowlist.json 2>/dev/null || printf '')
-fi
-FP_REFRESH="Refresh: run 'bkit upgrade', re-paste the list from .claude/bkit-cloud.md section Network access into the cloud environment, then set BKIT_CLOUD_ALLOWLIST_FINGERPRINT to the fingerprint printed there."
-if ! [[ "$EXPECTED_FP" =~ ^[0-9a-f]{8}$ ]]; then
-  fp_warn "WARNING: the expected fingerprint is unavailable (.bkit/allowlist.json has no valid 8-hex fingerprint, is not valid JSON, or jq is missing), so the cloud network allowlist cannot be compared. Fix: run 'bkit upgrade' in the repo and install jq."
-elif [ -z "${BKIT_CLOUD_ALLOWLIST_FINGERPRINT:-}" ]; then
-  fp_warn "WARNING: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is not set, so the cloud network allowlist cannot be checked for staleness. Expected fingerprint: $EXPECTED_FP. $FP_REFRESH"
-elif ! [[ "$BKIT_CLOUD_ALLOWLIST_FINGERPRINT" =~ ^[0-9a-f]{8}$ ]]; then
-  fp_warn "WARNING: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is not an 8-hex fingerprint (value not shown). Expected fingerprint: $EXPECTED_FP. $FP_REFRESH"
-elif [ "$BKIT_CLOUD_ALLOWLIST_FINGERPRINT" != "$EXPECTED_FP" ]; then
-  fp_warn "WARNING: the cloud network allowlist is stale: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is $BKIT_CLOUD_ALLOWLIST_FINGERPRINT, the repo expects $EXPECTED_FP. $FP_REFRESH"
-else
-  log "allowlist fingerprint $EXPECTED_FP: operator-asserted match; the deployed dashboard allowlist is unverified"
-fi
-
 if [ -f pnpm-lock.yaml ] && command -v pnpm >/dev/null 2>&1; then
   log "pnpm install --frozen-lockfile"
   pnpm install --frozen-lockfile --prefer-offline || log "pnpm install failed (non-blocking)"
@@ -181,9 +154,7 @@ fi
 #
 # Docker daemon — PREREQUISITE for any containerised local stack below. Cloud
 # sessions ship the docker CLI but no init system, so nothing starts the daemon
-# for you, and image pulls go through the egress proxy: declare the registry
-# hosts in .agents/context.md § Allowed domains or every pull 403s. Needs
-# root / a privileged container; on a plain host this self-skips.
+# for you. Needs root / a privileged container; on a plain host this self-skips.
 # if command -v dockerd >/dev/null 2>&1 && ! docker info >/dev/null 2>&1; then
 #   log "starting dockerd"
 #   nohup dockerd >/tmp/dockerd.log 2>&1 &
diff --git a/.cursor/Dockerfile b/.cursor/Dockerfile
index 9a9a78f8f..33909b70f 100644
--- a/.cursor/Dockerfile
+++ b/.cursor/Dockerfile
@@ -16,7 +16,7 @@
 FROM ubuntu:26.04@sha256:2260313b31c8c011cd2eebe728008efac1b3982be73eb71348ea2648d2c0e09b
 
 # --- Consumer-owned: base system + Node ------------------------------------
-# bkit's toolchain assumes curl, ca-certificates, and Node >=24 are on PATH
+# bkit's toolchain assumes curl, ca-certificates, and Node >=24.22.0 are on PATH
 # before the bkit toolchain section runs. Pin Node to match your repo's `engines.node`.
 # apt packages here and below carry no version: they track the pinned base release,
 # security updates included. `pkg=<version>` pins break rebuilds once Ubuntu drops
diff --git a/.cursor/commands/manage.md b/.cursor/commands/manage.md
index df5ec70ca..560a7afcb 100644
--- a/.cursor/commands/manage.md
+++ b/.cursor/commands/manage.md
@@ -194,6 +194,7 @@ Manage — Run one parent issue or milestone to completion, only when the owner
      - Word each predicted question as a condition with a limit. Anything beyond the limit is a new question.
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
      - Close with one line per build: `should run to landing` or `will probably stop at {point}`. Run the builds with no open question first.
+   - Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`.
    - Post one new comment per issue concerned, never in the status comment. Questions on several issues or the whole run go on the parent.
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
diff --git a/.cursor/environment.json b/.cursor/environment.json
index b20a9c02a..5ff9f42bb 100644
--- a/.cursor/environment.json
+++ b/.cursor/environment.json
@@ -2,5 +2,5 @@
   "build": {
     "dockerfile": "Dockerfile"
   },
-  "install": "printf 'CLOUD_CURSOR\\n' > .bkit/.runtime-cursor && pnpm install --frozen-lockfile && ([ ! -f .vale.ini ] || vale sync) && pnpm exec bkit context provision"
+  "install": "export PATH=\"/usr/local/bin:$PATH\" && printf 'CLOUD_CURSOR\\n' > .bkit/.runtime-cursor && pnpm install --frozen-lockfile && ([ ! -f .vale.ini ] || vale sync) && pnpm exec bkit context provision"
 }
diff --git a/.cursor/hooks/bkit-preflight.sh b/.cursor/hooks/bkit-preflight.sh
index d5269edf6..805125e59 100755
--- a/.cursor/hooks/bkit-preflight.sh
+++ b/.cursor/hooks/bkit-preflight.sh
@@ -137,28 +137,6 @@ if BKIT_REPO_ROOT=$(git rev-parse --show-toplevel 2>/dev/null) && [[ -d "$BKIT_R
     || echo "[bkit-runtime] could not write .bkit/.runtime-cursor — runtime will resolve as LOCAL" >&2
 fi
 
-# Allowlist fingerprint compare — compares BKIT_CLOUD_ALLOWLIST_FINGERPRINT with
-# `widenedFingerprint` in .bkit/allowlist.json. Warns on stderr and carries on;
-# never exits non-zero because .cursor/hooks.json runs this hook failClosed: true.
-BKIT_ALLOWLIST_FILE="${BKIT_REPO_ROOT:+$BKIT_REPO_ROOT/.bkit/allowlist.json}"
-if [[ -n "$BKIT_ALLOWLIST_FILE" && -f "$BKIT_ALLOWLIST_FILE" ]]; then
-  if ! command -v jq >/dev/null 2>&1; then
-    echo "[bkit-allowlist] jq is not on PATH — skipping allowlist fingerprint check" >&2
-  else
-    BKIT_EXPECTED_FP=$(jq -r '.widenedFingerprint // empty' "$BKIT_ALLOWLIST_FILE" 2>/dev/null || printf '')
-    if [[ "$BKIT_EXPECTED_FP" =~ ^[0-9a-f]{8}$ ]]; then
-      BKIT_FP_REFRESH="Refresh: run 'bkit upgrade', re-paste the list from .cursor/bkit-cloud.md § Network access into the Cursor dashboard, then set BKIT_CLOUD_ALLOWLIST_FINGERPRINT to the fingerprint printed there."
-      if [[ -z "${BKIT_CLOUD_ALLOWLIST_FINGERPRINT:-}" ]]; then
-        echo "[bkit-allowlist] WARNING: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is not set — set it to $BKIT_EXPECTED_FP from .cursor/bkit-cloud.md § Network access so stale dashboard lists are caught. $BKIT_FP_REFRESH" >&2
-      elif ! [[ "$BKIT_CLOUD_ALLOWLIST_FINGERPRINT" =~ ^[0-9a-f]{8}$ ]]; then
-        echo "[bkit-allowlist] WARNING: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is not an 8-hex fingerprint (value not shown); the dashboard list may be stale (repo expects $BKIT_EXPECTED_FP). $BKIT_FP_REFRESH" >&2
-      elif [[ "$BKIT_CLOUD_ALLOWLIST_FINGERPRINT" != "$BKIT_EXPECTED_FP" ]]; then
-        echo "[bkit-allowlist] WARNING: the dashboard network allowlist is stale: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is $BKIT_CLOUD_ALLOWLIST_FINGERPRINT, repo expects $BKIT_EXPECTED_FP. $BKIT_FP_REFRESH" >&2
-      fi
-    fi
-  fi
-fi
-
 # Brew dep preflight — N/A on Cursor Cloud.
 # Cursor Cloud runs in a containerised env where required CLIs (gh, jq, vale, pnpm, bun) are
 # pre-installed via .cursor/Dockerfile, so the laptop-side brew check makes no sense here.
diff --git a/.gitignore b/.gitignore
index bf3c96686..63edc1328 100644
--- a/.gitignore
+++ b/.gitignore
@@ -72,12 +72,17 @@ docs/plans/*/logs/**/.rebase-failed
 # Claude Code /schedule daemon lock
 .claude/scheduled_tasks.lock
 
-# Cloud setup docs — `bkit install` inlines resolved .envrc secrets; never commit.
-# One per host: .claude/bkit-cloud.md (Claude Code web), .cursor/bkit-cloud.md (Cursor Cloud Agents), .codex/bkit-cloud.md (Codex Cloud), .agents/plugins/bkit/bkit-cloud.md (Antigravity Remote Agents)
+# Cloud setup — `bkit install` writes a guide and a keys file per host, for this machine only.
+# `.env.bkit-cloud` holds live keys from the env files `.envrc` loads; never commit.
+# .claude (Claude Code web), .cursor (Cursor Cloud Agents), .codex (Codex Cloud), .agents/plugins/bkit (Antigravity Remote Agents)
 .claude/bkit-cloud.md
+.claude/.env.bkit-cloud
 .cursor/bkit-cloud.md
+.cursor/.env.bkit-cloud
 .codex/bkit-cloud.md
+.codex/.env.bkit-cloud
 .agents/plugins/bkit/bkit-cloud.md
+.agents/plugins/bkit/.env.bkit-cloud
 
 # Claude native worktrees (isolation:worktree / EnterWorktree) — transient full-tree
 # copies; ignore or bkit:slop:delta double-counts the checkout
diff --git a/.husky/pre-push b/.husky/pre-push
index 798388deb..04436eaf9 100755
--- a/.husky/pre-push
+++ b/.husky/pre-push
@@ -518,10 +518,6 @@ fi
 if [ "$MIN_PUSH" = "1" ]; then
   echo "[pre-push] min push — bkit:gate:min instead of the full gate" >&2
   pnpm -s bkit ci push-gate --gate=bkit:gate:min < /dev/null
-elif [ "$BRANCH" = "feat/1334-owner-waits-idle" ] && [ "$PUSH_SHAS" = " $PUSH_BRANCH_SHA" ]; then
-  # Trial for #1293, on this branch only: short checks for its work-in-progress pushes.
-  echo "[pre-push] trial branch — bkit:gate:min instead of the full gate" >&2
-  pnpm -s bkit ci push-gate --gate=bkit:gate:min < /dev/null
 elif [ "$IS_REVERT" = "1" ]; then
   echo "[pre-push] revert branch/commit detected — skipping the test suite"
   pnpm -s bkit ci push-gate --gate=bkit:gate:static < /dev/null
diff --git a/.nvmrc b/.nvmrc
index a45fd52cc..2d13ceba3 100644
--- a/.nvmrc
+++ b/.nvmrc
@@ -1 +1 @@
-24
+24.24.0
diff --git a/.opencode/commands/manage.md b/.opencode/commands/manage.md
index c78a7d8cf..c52f1fb38 100644
--- a/.opencode/commands/manage.md
+++ b/.opencode/commands/manage.md
@@ -193,6 +193,7 @@ $ARGUMENTS
      - Word each predicted question as a condition with a limit. Anything beyond the limit is a new question.
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
      - Close with one line per build: `should run to landing` or `will probably stop at {point}`. Run the builds with no open question first.
+   - Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`.
    - Post one new comment per issue concerned, never in the status comment. Questions on several issues or the whole run go on the parent.
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
diff --git a/CONTRIBUTING.md b/CONTRIBUTING.md
index b1bed1e55..9f3fb8b90 100644
--- a/CONTRIBUTING.md
+++ b/CONTRIBUTING.md
@@ -9,7 +9,7 @@ bkit is a one-maintainer project, and outside contributions are welcome: bug rep
 
 ## Development setup
 
-- Node.js `>=24`
+- Node.js `>=24.22.0`
 - pnpm, via `corepack enable`
 - Vale, for prose checks (`brew install vale`), then run `vale sync` once
 
diff --git a/DETAILS.md b/DETAILS.md
index 85af31b6c..151f4af1a 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -7,7 +7,7 @@
   <a href="https://github.com/cbartens/bkit/actions/workflows/bkit-ci.yml"><img alt="CI" src="https://github.com/cbartens/bkit/actions/workflows/bkit-ci.yml/badge.svg?branch=main"></a>
   <a href="https://www.npmjs.com/package/@cbartens/bkit"><img alt="npm version" src="https://img.shields.io/npm/v/@cbartens/bkit"></a>
   <a href="#license"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue"></a>
-  <img alt="Node 24+" src="https://img.shields.io/badge/node-%E2%89%A524-339933">
+  <img alt="Node 24.22.0+" src="https://img.shields.io/badge/node-%E2%89%A524.22.0-339933">
   <img alt="Works with Claude, Codex, Antigravity, Cursor and OpenCode" src="https://img.shields.io/badge/works%20with-Claude%20%C2%B7%20Codex%20%C2%B7%20Antigravity%20%C2%B7%20Cursor%20%C2%B7%20OpenCode-8250df">
 </p>
 
@@ -350,7 +350,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>3017 symbols · 68 files"]
-    n_bkit_core_engine_install["install<br/>549 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>332 symbols · 15 files<br/>1 open finding"]
@@ -359,8 +359,8 @@ flowchart LR
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
   n_bkit_core_engine_commands -->|688| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|607| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|261| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|215| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|259| n_bkit_core_engine_install
+  n_bkit_core_engine_install -->|211| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|106| n_bkit_core_engine_checks
   n_bkit_core_engine_checks -->|102| n_bkit_core_engine_install
@@ -617,7 +617,7 @@ On real bkit sessions they saved 1–3% of the bill, and each changes what the a
 
 ## Quick start
 
-You need a GitHub repository, **Node 24+**, **pnpm**, and one of the supported AI coding tools.
+You need a GitHub repository, **Node 24.22.0+**, **pnpm**, and one of the supported AI coding tools.
 
 **Let your agent set it up:** paste the [install prompt](.bkit/install.md#install--first-time) into your coding tool. It walks through installation and the optional templates that fit your project.
 
diff --git a/README.md b/README.md
index e0a6f9cc1..ab834aa6b 100644
--- a/README.md
+++ b/README.md
@@ -7,7 +7,7 @@
   <a href="https://github.com/cbartens/bkit/actions/workflows/bkit-ci.yml"><img alt="CI" src="https://github.com/cbartens/bkit/actions/workflows/bkit-ci.yml/badge.svg?branch=main"></a>
   <a href="https://www.npmjs.com/package/@cbartens/bkit"><img alt="npm version" src="https://img.shields.io/npm/v/@cbartens/bkit"></a>
   <a href="#license"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue"></a>
-  <img alt="Node 24+" src="https://img.shields.io/badge/node-%E2%89%A524-339933">
+  <img alt="Node 24.22.0+" src="https://img.shields.io/badge/node-%E2%89%A524.22.0-339933">
   <img alt="Works with Claude, Codex, Antigravity, Cursor and OpenCode" src="https://img.shields.io/badge/works%20with-Claude%20%C2%B7%20Codex%20%C2%B7%20Antigravity%20%C2%B7%20Cursor%20%C2%B7%20OpenCode-8250df">
 </p>
 
@@ -31,7 +31,7 @@ Works with **Claude, Codex, Antigravity, Cursor and OpenCode**. Uses **GitHub, L
 
 ## Quick start
 
-You need a GitHub repository, **Node 24+**, **pnpm**, and one of the supported AI coding tools.
+You need a GitHub repository, **Node 24.22.0+**, **pnpm**, and one of the supported AI coding tools.
 
 **Let your agent set it up:** paste the [install prompt](.bkit/install.md#install--first-time) into your coding tool. It walks through installation and the optional templates that fit your project.
 
diff --git a/dist/checks/after/auth.js b/dist/checks/after/auth.js
index 2bf2549fa..de50cb707 100644
--- a/dist/checks/after/auth.js
+++ b/dist/checks/after/auth.js
@@ -91,10 +91,10 @@ export function detectGhSecret(secretName) {
 /**
  * Build the consolidated cloud-secrets checklist advisory. Fires when the consumer's
  * repo has bkit-cloud.yml installed OR a `.claude/`, `.cursor/`, `.codex/` or Antigravity
- * plugin install present — each indicates cloud-side agent use. Lists one location per trigger present:
- * GitHub Actions for the router, plus each installed host's cloud dashboard with its
- * generated paste doc. Never depends on the issue tracker: every host's env block is the
- * same tracker-independent set (install/cloud-env.ts).
+ * plugin install present — each indicates cloud-side agent use. Lists one location per trigger
+ * present: GitHub Actions for the router, plus each installed host's cloud dashboard with its
+ * generated guide and keys file. With a host present, the agent route comes first. Never
+ * depends on the issue tracker: every host gets the same keys (install/cloud-env.ts).
  *
  * Returns null when none of the trigger paths exist.
  */
@@ -103,19 +103,19 @@ export function buildCloudDashboardsAdvisory(cwd) {
     const hosts = [
         [
             ".cursor",
-            "**Cursor Cloud Agents**: open `https://cursor.com/dashboard/cloud-agents` → **Secrets** → **New secret**. Add each line of the **Needed** block in `.cursor/bkit-cloud.md` (gitignored) as a **Runtime secret**, which programs read as an env var and the agent's transcript hides. The tools come from `.cursor/Dockerfile` and `.cursor/environment.json` in the repo; secrets come from this dashboard only.",
+            "**Cursor Cloud Agents**: open `https://cursor.com/dashboard/cloud-agents` → **Secrets** → **New secret**. Add each line under `# Needed` in `.cursor/.env.bkit-cloud` as a **Runtime secret**, which programs read as an env var and the agent's transcript hides. The network setting is in `.cursor/bkit-cloud.md`. The tools come from `.cursor/Dockerfile` and `.cursor/environment.json` in the repo; secrets come from this dashboard only.",
         ],
         [
             ".claude",
-            "**Claude Code (web)**: open `https://claude.ai/code` → environment selector → your environment → **Environment variables**. Paste the **Needed** block from `.claude/bkit-cloud.md` (gitignored), which also carries the setup script and network list. Claude reads all three from the environment, NOT from the repo, so changes here do not require a commit.",
+            "**Claude Code (web)**: open `https://claude.ai/code` → environment selector → your environment → **Environment variables**. Paste the lines under `# Needed` in `.claude/.env.bkit-cloud`. The setup script and the network access to choose are in `.claude/bkit-cloud.md`. Claude reads all three from the environment, NOT from the repo, so changes here do not require a commit.",
         ],
         [
             ".codex",
-            "**Codex Cloud**: open ChatGPT → **Settings > Codex Cloud > Environments** → your environment → **Environment variables**. Paste the **Needed** block from `.codex/bkit-cloud.md` (gitignored), which also carries the install script and allowed domains.",
+            "**Codex Cloud**: open ChatGPT → **Settings > Codex Cloud > Environments** → your environment → **Environment variables**. Paste the lines under `# Needed` in `.codex/.env.bkit-cloud`. The install script, the `NODE_USE_ENV_PROXY` variable and the network access to choose are in `.codex/bkit-cloud.md`.",
         ],
         [
             ".agents/plugins/bkit",
-            "**Antigravity Remote Agents**: open `https://antigravity.google.com` → your project → **Project Settings > Environment** → **+ Add variable**. Paste the **Needed** block from `.agents/plugins/bkit/bkit-cloud.md` (gitignored), which also carries the setup script.",
+            "**Antigravity Remote Agents**: open `https://antigravity.google.com` → your project → **Project Settings > Environment** → **+ Add variable**. Paste the lines under `# Needed` in `.agents/plugins/bkit/.env.bkit-cloud`. The setup script is in `.agents/plugins/bkit/bkit-cloud.md`.",
         ],
     ];
     const present = hosts.filter(([dir]) => fs.existsSync(path.join(cwd, dir)));
@@ -149,7 +149,10 @@ export function buildCloudDashboardsAdvisory(cwd) {
         id: "cloud-secrets-three-locations",
         severity: "advisory",
         detect: "The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.",
-        action: "Set each secret in the required locations:\n\n" +
+        action: (present.length === 0
+            ? ""
+            : "An agent on this machine that can control a browser where you are signed in can do the dashboard setup. Ask it to follow the `bkit-cloud.md` named below for your host, never to open the `.env.bkit-cloud` beside it, and to stop where the keys go: paste the keys yourself. Both files are gitignored.\n\n") +
+            "Set each secret in the required locations:\n\n" +
             sections.map((s, i) => `${i + 1}. ${s}\n\n`).join("") +
             "**Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.\n\n" +
             "Same VALUE in all places.",
diff --git a/dist/checks/before/files.js b/dist/checks/before/files.js
index 61a2ab64f..9cdd6a8ff 100644
--- a/dist/checks/before/files.js
+++ b/dist/checks/before/files.js
@@ -137,27 +137,6 @@ export function detectOpencodeSubstringFetchGrants(cwd) {
         action: `Review each entry. If you did not add it, remove it from \`permission.bash\` in ${OPENCODE_JSON_REL}; shell \`curl\` / \`wget\` then fall back to the \`curl *\` / \`wget *\` ask. bkit no longer writes these entries and never removes them for you.`,
     };
 }
-const CLOUD_BOOTSTRAP_REL = ".claude/hooks/bkit-cloud-bootstrap.sh";
-const CLOUD_BOOTSTRAP_TEMPLATE_REL = ".bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh";
-/**
- * Advisory: an adopted `.claude/hooks/bkit-cloud-bootstrap.sh` never reads
- * `BKIT_CLOUD_ALLOWLIST_FINGERPRINT`, so a stale cloud network allowlist goes unwarned.
- * Matches the variable name, never byte identity, so a customised bootstrap that compares
- * the variable its own way is accepted. Silent when no bootstrap is adopted. Reads only.
- */
-export function detectCloudBootstrapFingerprintMissing(cwd) {
-    const abs = path.join(cwd, CLOUD_BOOTSTRAP_REL);
-    if (!fs.existsSync(abs))
-        return null;
-    if (fs.readFileSync(abs, "utf-8").includes("BKIT_CLOUD_ALLOWLIST_FINGERPRINT"))
-        return null;
-    return {
-        id: "cloud-bootstrap-fingerprint-missing",
-        severity: "advisory",
-        detect: `${CLOUD_BOOTSTRAP_REL} never reads \`BKIT_CLOUD_ALLOWLIST_FINGERPRINT\`, so a cloud session cannot warn when the network allowlist pasted into the cloud dashboard is stale.`,
-        action: `Copy the fingerprint block (the \`EXPECTED_FP\` section after the workspace-trust check) from ${CLOUD_BOOTSTRAP_TEMPLATE_REL} into ${CLOUD_BOOTSTRAP_REL}, or compare \`BKIT_CLOUD_ALLOWLIST_FINGERPRINT\` with the \`fingerprint\` in \`.bkit/allowlist.json\` your own way. Then set the variable in the cloud environment to the fingerprint printed in \`.claude/bkit-cloud.md\` § Network access.`,
-    };
-}
 const CLAUDE_SETTINGS_REL = path.join(".claude", "settings.json");
 /**
  * Advisory: detect when a JSON file is missing content the template owns.
diff --git a/dist/checks/before/index.js b/dist/checks/before/index.js
index 50eb8989f..8506f7c86 100644
--- a/dist/checks/before/index.js
+++ b/dist/checks/before/index.js
@@ -17,7 +17,7 @@
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { detectBkitNotOnPath, detectMalformedPackageJson, detectNoPackageJson, detectNotGitRepo, detectInvalidAskSettings, detectInvalidAutoCompactWindow, detectInvalidEscalateSettings, detectBuildPublish, detectInvalidTaskCaps, detectTaskCapFormStale, detectUnmarkedPlans, } from "./repo.js";
-import { MARKERED_TEXT_DRIFT_PATHS, detectGitignoreBlockDuplicates, detectPlaywrightReporterHostile, detectOpencodeSubstringFetchGrants, detectCloudBootstrapFingerprintMissing, detectCursorHooksUnknownEvent, detectTier2JsonDrift, detectTier2TextDrift, JSON_DRIFT_PATHS, } from "./files.js";
+import { MARKERED_TEXT_DRIFT_PATHS, detectGitignoreBlockDuplicates, detectPlaywrightReporterHostile, detectOpencodeSubstringFetchGrants, detectCursorHooksUnknownEvent, detectTier2JsonDrift, detectTier2TextDrift, JSON_DRIFT_PATHS, } from "./files.js";
 import { detectBkitVersionMajorDowngrade, detectBkitVersionPinStale } from "./version.js";
 import { detectContextFetchContextMissing, detectContextFetchMissing, detectContextFetchProvisionMissing, detectContextFetchSourceNotEnabled, detectContextFetchUnbounded, } from "./context-fetch.js";
 import { detectExtraMcpServers, detectMissingMcpServers } from "./mcp.js";
@@ -118,9 +118,6 @@ export function runPreflight(modules, cwd = process.cwd(), installingVersion, is
     const opencodeSubstringGrants = detectOpencodeSubstringFetchGrants(cwd);
     if (opencodeSubstringGrants)
         advisories.push(opencodeSubstringGrants);
-    const cloudBootstrapFingerprint = detectCloudBootstrapFingerprintMissing(cwd);
-    if (cloudBootstrapFingerprint)
-        advisories.push(cloudBootstrapFingerprint);
     const contextFetch = detectContextFetchMissing(cwd);
     if (contextFetch)
         advisories.push(contextFetch);
diff --git a/dist/checks/tips/catalogue.js b/dist/checks/tips/catalogue.js
index 0934e3563..7ca461ec1 100644
--- a/dist/checks/tips/catalogue.js
+++ b/dist/checks/tips/catalogue.js
@@ -226,26 +226,26 @@ function mcpScopeTipText(cwd) {
 /** The `cloud` tip's `ask` / `steps` for the recorded `bkit.cloud.agent`. */
 function cloudTipText(agent) {
     const copy = "copy .bkit/templates/.github/workflows/bkit-cloud.yml to .github/workflows/bkit-cloud.yml";
-    const tail = "then tell me which dashboard settings are left.";
+    const tailFor = (host) => `then offer to do the remaining dashboard settings in the browser by following .${host}/bkit-cloud.md, leaving sign-in and the keys to me. If you cannot control a browser, tell me which are left.`;
     switch (agent) {
         case "claude":
             return {
-                ask: `Check my cloud-agent setup against .bkit/cloud.md: install the Claude GitHub App on the repo, ${copy} and .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh to .claude/hooks/, run \`gh secret set BKIT_ANTHROPIC_API_KEY\` (or, keyless, \`gh variable set\` ANTHROPIC_FEDERATION_RULE_ID and ANTHROPIC_ORGANIZATION_ID from a Claude Console federation rule), ${tail}`,
+                ask: `Check my cloud-agent setup against .bkit/cloud.md: install the Claude GitHub App on the repo, ${copy} and .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh to .claude/hooks/, run \`gh secret set BKIT_ANTHROPIC_API_KEY\` (or, keyless, \`gh variable set\` ANTHROPIC_FEDERATION_RULE_ID and ANTHROPIC_ORGANIZATION_ID from a Claude Console federation rule), ${tailFor("claude")}`,
                 steps: CLOUD_STEPS,
             };
         case "codex":
             return {
-                ask: `Check my cloud-agent setup against .bkit/cloud.md: confirm bkit was installed with --codex, ${copy}, run \`gh secret set BKIT_OPENAI_API_KEY\`, ${tail}`,
+                ask: `Check my cloud-agent setup against .bkit/cloud.md: confirm bkit was installed with --codex, ${copy}, run \`gh secret set BKIT_OPENAI_API_KEY\`, ${tailFor("codex")}`,
                 steps: CLOUD_STEPS,
             };
         case "opencode":
             return {
-                ask: `Check my cloud-agent setup against .bkit/cloud.md: ${copy}, set the opencode provider's BKIT_ API key as a repo secret (the name is in .bkit/cloud.md), ${tail}`,
+                ask: `Check my cloud-agent setup against .bkit/cloud.md: ${copy}, set the opencode provider's BKIT_ API key as a repo secret (the name is in .bkit/cloud.md), then tell me which dashboard settings are left.`,
                 steps: CLOUD_STEPS,
             };
         default:
             return {
-                ask: `Check my cloud-agent setup against .bkit/cloud.md: copy .bkit/templates/.cursor/environment.json and .bkit/templates/.cursor/Dockerfile to .cursor/, ${tail}`,
+                ask: `Check my cloud-agent setup against .bkit/cloud.md: copy .bkit/templates/.cursor/environment.json and .bkit/templates/.cursor/Dockerfile to .cursor/, ${tailFor("cursor")}`,
                 steps: CLOUD_STEPS,
             };
     }
@@ -413,7 +413,7 @@ export const SETUP_TIPS = [
         title: "Finish cloud setup",
         line: "You've turned on cloud agents, but setup isn't finished, so cloud runs will stop partway. Finish the remaining steps.",
         why: "With cloud agents, bkit runs on its own: a change that passes its checks gets shipped and one that fails gets investigated, with nobody at the keyboard. That only works once every piece is in place.",
-        ask: "Check my cloud-agent setup against .bkit/cloud.md: copy .bkit/templates/.github/workflows/bkit-cloud.yml to .github/workflows/bkit-cloud.yml, set the agent's credential as a repo secret under its BKIT_ name, then tell me which dashboard settings are left.",
+        ask: "Check my cloud-agent setup against .bkit/cloud.md: copy .bkit/templates/.github/workflows/bkit-cloud.yml to .github/workflows/bkit-cloud.yml, set the agent's credential as a repo secret under its BKIT_ name, then offer to do the remaining dashboard settings in the browser by following the host's bkit-cloud.md where it has one, leaving sign-in and the keys to me. If you cannot control a browser, tell me which are left.",
         steps: "`.bkit/cloud.md`; `.bkit/templates.md` § Cloud-agent workflow and § Cursor.",
         resolve: (cwd) => cloudTipText(readBkitConfig(cwd).cloudAgents),
         fires: (cwd) => {
diff --git a/dist/commands/install/uninstall.js b/dist/commands/install/uninstall.js
index edbb73330..0df8fe040 100644
--- a/dist/commands/install/uninstall.js
+++ b/dist/commands/install/uninstall.js
@@ -40,7 +40,7 @@ import { applyModelOverrides, buildOpencodeModelLookup, extendLookupsWithRaised,
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { SEEDED_BKIT_DEFAULTS } from "../../install/modules/core.js";
-import { ANTIGRAVITY_CLOUD_RELPATH, CLAUDE_CLOUD_RELPATH, CODEX_CLOUD_RELPATH, CURSOR_CLOUD_RELPATH, } from "../../install/cloud-env.js";
+import { CLOUD_GUIDE_RELPATHS, cloudKeysRelpath } from "../../install/cloud-env.js";
 import { LOG_PREFIX, setLogPrefix } from "../../shared/log-prefix.js";
 import { isOpencodeSubstringFetchKey, redactUrlParts } from "../../checks/before/files.js";
 import { unusedTrackerMcpServers } from "../../checks/before/mcp.js";
@@ -802,16 +802,14 @@ export async function runUninstall(modules, ctx) {
             }
         }
     }
-    // Remove each uninstalled host's generated `bkit-cloud.md` (untracked,
-    // gitignored — holds resolved secrets). Not in the manifest, so the table-driven pass
-    // never sees them; delete explicitly so a live-secrets file is never left behind.
-    // Pushed to result.deleted so a dry-run reports them too.
-    const cloudDocs = [
-        ["claude", CLAUDE_CLOUD_RELPATH],
-        ["cursor", CURSOR_CLOUD_RELPATH],
-        ["codex", CODEX_CLOUD_RELPATH],
-        ["antigravity", ANTIGRAVITY_CLOUD_RELPATH],
-    ];
+    // Remove each uninstalled host's generated guide and keys file (untracked, gitignored).
+    // Not in the manifest, so the table-driven pass never sees them; delete explicitly so a
+    // live-secrets file is never left behind. Pushed to result.deleted so a dry-run reports
+    // them too.
+    const cloudDocs = ["claude", "cursor", "codex", "antigravity"].flatMap((host) => [
+        [host, CLOUD_GUIDE_RELPATHS[host]],
+        [host, cloudKeysRelpath(host)],
+    ]);
     for (const [host, relPath] of cloudDocs) {
         if (!moduleList.includes(host))
             continue;
@@ -821,7 +819,7 @@ export async function runUninstall(modules, ctx) {
         result.deleted.push(relPath);
         if (!ctx.dryRun) {
             fs.rmSync(cloudAbs, { force: true });
-            console.log(`${ctx.logPrefix} delete: ${relPath} (generated cloud setup doc)`);
+            console.log(`${ctx.logPrefix} delete: ${relPath} (generated cloud setup file)`);
         }
     }
     // Full/core uninstall: the consumer's template copies (`.bkit/templates/`) are
diff --git a/dist/commands/install/upgrade.js b/dist/commands/install/upgrade.js
index 1ac093ff1..a07dd7b64 100644
--- a/dist/commands/install/upgrade.js
+++ b/dist/commands/install/upgrade.js
@@ -40,7 +40,7 @@ import { detectInstalledHostModules } from "../../install/hosts.js";
 import { detectInstalledModules } from "./check.js";
 import { remapTemplateDest } from "../../install/template-copies.js";
 import { syncAreaMap, syncProjectDocs } from "../../install/project-docs.js";
-import { ANTIGRAVITY_CLOUD_RELPATH, CLAUDE_CLOUD_RELPATH, CODEX_CLOUD_RELPATH, CURSOR_CLOUD_RELPATH, writeClaudeCloudDoc, writeAntigravityCloudDoc, writeCodexCloudDoc, writeCursorCloudDoc, writeCursorCliPermissionsArtifact, resolveClaudeDerivedAllows, } from "../../install/cloud-env.js";
+import { CLOUD_GUIDE_RELPATHS, cloudGuideLogNote, writeClaudeCloudDoc, writeAntigravityCloudDoc, writeCodexCloudDoc, writeCursorCloudDoc, writeCursorCliPermissionsArtifact, resolveClaudeDerivedAllows, } from "../../install/cloud-env.js";
 import { writeCodexRulesArtifact } from "../../install/shell-permissions.js";
 import { formatTrackerAdoptionOffer, syncTemplateCopies, formatTemplateChanges, warnMissingLintStagedConfig, } from "../../install/template-copies.js";
 import { formatPayloadLinkChanges, syncPayloadLinks } from "../../install/payload-links.js";
@@ -511,16 +511,11 @@ export async function runUpgradeCommand(upgradeFlags) {
                 const relPath = remapTemplateDest(entRel);
                 // Each cloud host's `bkit-cloud.md` is a GENERATED output file (the write*CloudDoc
                 // functions of install/cloud-env.ts), not a payload
-                // file to reconcile: install/upgrade regenerate them with resolved secret values,
-                // so the raw source is never a byte-match and the walk must never drift-flag or
-                // overwrite them. Regenerated explicitly in the runUpgrade block below
-                // (host-gated, non-dry-run).
-                if (relPath === CLAUDE_CLOUD_RELPATH ||
-                    relPath === CURSOR_CLOUD_RELPATH ||
-                    relPath === CODEX_CLOUD_RELPATH ||
-                    relPath === ANTIGRAVITY_CLOUD_RELPATH) {
+                // file to reconcile: install/upgrade render them for this repo and machine, so the
+                // raw source is never a byte-match and the walk must never drift-flag or overwrite
+                // them. Regenerated explicitly in the runUpgrade block below (host-gated, non-dry-run).
+                if (Object.values(CLOUD_GUIDE_RELPATHS).includes(relPath))
                     continue;
-                }
                 if (relPath === MCP_ROOT_RELPATH || relPath === CURSOR_MCP_RELPATH)
                     continue;
                 const entry = entryByPath.get(relPath);
@@ -780,36 +775,25 @@ export async function runUpgradeCommand(upgradeFlags) {
     for (const w of mcpWs.writes) {
         console.log(`${LOG_PREFIX}${upgradeFlags.dryRun ? " [dry-run]" : ""} upgrade: ${path.relative(process.cwd(), w.path)} (tracker MCP entry)`);
     }
-    // Regenerate `.claude/bkit-cloud.md` (excluded from the payload walk above — it is a
-    // generated, untracked, secret-bearing OUTPUT file). Claude-host-gated so upgrade
-    // never force-creates it for a non-claude repo; non-dry-run so `bkit check` never
-    // writes resolved secrets. Rotated secrets / version bumps reach the paste doc via
-    // the same helper install uses (runClaudeModule). Untracked → not in canonicalHashes.
+    // Regenerate each cloud host's guide and keys file, the same helpers install uses
+    // (install/cloud-env.ts). After runUpgrade, whose walk wrote the `.gitignore` lines that keep
+    // them out of git. Host-gated so upgrade never force-creates them; non-dry-run so `bkit check`
+    // never writes secrets. Untracked → not in canonicalHashes.
+    if (!upgradeFlags.dryRun && tokens) {
+        for (const [host, writeCloudDoc] of [
+            ["claude", writeClaudeCloudDoc],
+            ["cursor", writeCursorCloudDoc],
+            ["codex", writeCodexCloudDoc],
+            ["antigravity", writeAntigravityCloudDoc],
+        ]) {
+            if (renderModules.has(host) && writeCloudDoc(process.cwd(), tokens)) {
+                console.log(`${LOG_PREFIX} upgrade: ${CLOUD_GUIDE_RELPATHS[host]} (regenerated — ${cloudGuideLogNote(host)})`);
+            }
+        }
+    }
     // What enrich recorded this upgrade, threaded into the one .bkit/version writer.
     // null = not determined (dry run / no settings file) -> keep the prior record.
     let upgradeClaudeAllowDerived = null;
-    if (!upgradeFlags.dryRun && renderModules.has("claude") && tokens) {
-        if (writeClaudeCloudDoc(process.cwd(), tokens)) {
-            console.log(`${LOG_PREFIX} upgrade: .claude/bkit-cloud.md (regenerated — gitignored, holds resolved secrets)`);
-        }
-    }
-    // Same for the Cursor, Codex and Antigravity docs — host-gated twins, excluded from the
-    // payload walk above for the same reason as the Claude doc.
-    if (!upgradeFlags.dryRun && renderModules.has("cursor") && tokens) {
-        if (writeCursorCloudDoc(process.cwd(), tokens)) {
-            console.log(`${LOG_PREFIX} upgrade: .cursor/bkit-cloud.md (regenerated — gitignored, holds resolved secrets)`);
-        }
-    }
-    if (!upgradeFlags.dryRun && renderModules.has("codex") && tokens) {
-        if (writeCodexCloudDoc(process.cwd(), tokens)) {
-            console.log(`${LOG_PREFIX} upgrade: .codex/bkit-cloud.md (regenerated — gitignored, holds resolved secrets)`);
-        }
-    }
-    if (!upgradeFlags.dryRun && renderModules.has("antigravity") && tokens) {
-        if (writeAntigravityCloudDoc(process.cwd(), tokens)) {
-            console.log(`${LOG_PREFIX} upgrade: ${ANTIGRAVITY_CLOUD_RELPATH} (regenerated — gitignored, holds resolved secrets)`);
-        }
-    }
     // Network allowlist + MCP allows — OpenCode from renderOpencodeJson; Claude enrich
     // below; `.bkit/allowlist.json` in renderManagedOutputs above; Cursor
     // `.cursor/cli.json` only when cursor module installed. Written artifacts get their
diff --git a/dist/commands/workflow/time-split.js b/dist/commands/workflow/time-split.js
index e877961d5..87afdba5f 100644
--- a/dist/commands/workflow/time-split.js
+++ b/dist/commands/workflow/time-split.js
@@ -135,8 +135,15 @@ function spansTotalMs(spans) {
     }
     return total;
 }
+function endsOwnerStop(r) {
+    if (r.type === "owner-answer")
+        return true;
+    return (r.type === "decision-answer" && (r.by === "owner" || r.by === "manager") && r.why !== "rerun");
+}
 /**
- * Owner pause stops from `owner-pause` / `owner-answer` rows.
+ * Owner pause stops. A stop runs from an `owner-pause` row to the next `owner-answer` row, or to
+ * the next `decision-answer` row by the owner or the manager that is not an automatic re-run,
+ * whichever comes first.
  * Consecutive `owner-pause` rows while already paused coalesce into the same stop.
  * When `closeOpenAtMs` is provided, an unanswered stop closes at that timestamp (still marked `open: true`).
  */
@@ -152,7 +159,7 @@ export function ownerStops(rows, closeOpenAtMs) {
                 open = { start: at, reason: typeof r.reason === "string" ? r.reason : null };
             }
         }
-        else if (r.type === "owner-answer" && open !== null) {
+        else if (open !== null && endsOwnerStop(r)) {
             const end = Math.max(open.start, at);
             stops.push({
                 start: open.start,
diff --git a/dist/install/cloud-env.js b/dist/install/cloud-env.js
index 76209215d..a8117af32 100644
--- a/dist/install/cloud-env.js
+++ b/dist/install/cloud-env.js
@@ -1,17 +1,19 @@
-// install/cloud-env.ts — resolve a copy-paste-ready cloud env-var block by *following
-// the consumer's `.envrc`*.
+// install/cloud-env.ts — the two generated files of each cloud host: the setup guide
+// (`bkit-cloud.md`) and, beside it, the keys file (`.env.bkit-cloud`).
 //
-// The generated `bkit-cloud.md` of each cloud host (the RELPATH constants below, written by
-// the claude / cursor / codex / antigravity host modules) inlines REAL SECRET VALUES, so it
-// is gitignored + chmod 600 and never committed. All four carry the same keys, split into
-// needed and optional, and the same final check. This module owns
-// the stack-agnostic resolution: it reads whatever dotenv files the repo's `.envrc`
-// sources, honours the `.envrc` `unset` lines, and drops session-hijack keys.
-// bkit hardcodes NO stack-specific key lists — the stack knowledge lives in the
-// consumer's `.envrc`, keeping bkit's shipped surface stack-independent.
+// The guide holds the steps and scripts and no key value, so an agent can follow it. The keys
+// file holds REAL SECRET VALUES, so it is owner-only from the moment it exists and is written
+// only where git ignores it. All four hosts carry the same keys, split into needed and
+// optional, and the same final check.
+//
+// The keys come from *following the consumer's `.envrc`*: this module reads whatever dotenv
+// files it sources, honours its `unset` lines, and drops session-hijack keys. bkit hardcodes
+// NO stack-specific key lists — the stack knowledge lives in the consumer's `.envrc`, keeping
+// bkit's shipped surface stack-independent.
 //
 // Excluded keys are exactly the vars `.envrc` unsets, and the review key is
 // BKIT_ANTHROPIC_API_KEY — both derived here without a bespoke key list.
+import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { readJsonFile } from "../shared/json.js";
@@ -19,21 +21,37 @@ import { getSharedRoot } from "../shared/package-roots.js";
 import { readBkitConfig } from "../shared/settings.js";
 import { tokenKeys } from "../checks/before/env.js";
 import { applyTokens } from "./placeholders.js";
-import { BKIT_EGRESS_SOURCES, MULTI_TENANT_APEXES } from "../shared/egress.js";
-import { sha256 } from "./version-file.js";
+import { BKIT_EGRESS_SOURCES } from "../shared/egress.js";
 import { buildCursorShellDeny } from "./shell-permissions.js";
-// Consumer-relative paths of the generated docs. Shared so the upgrade template walk
-// (commands/install/install.ts) can exclude them — they are generated OUTPUT files, never
-// templates to reconcile. One per cloud host (Claude Code on the web / Cursor Cloud Agents /
-// Codex Cloud / Antigravity Remote Agents); all inline resolved secrets, all gitignored +
-// chmod 600.
+// Consumer-relative paths of the generated guides, one per cloud host (Claude Code on the web /
+// Cursor Cloud Agents / Codex Cloud / Antigravity Remote Agents). Shared so the upgrade template
+// walk (commands/install/upgrade.ts) can exclude them: they are generated OUTPUT files, never
+// templates to reconcile.
 export const CLAUDE_CLOUD_RELPATH = path.join(".claude", "bkit-cloud.md");
 export const CURSOR_CLOUD_RELPATH = path.join(".cursor", "bkit-cloud.md");
 export const CODEX_CLOUD_RELPATH = path.join(".codex", "bkit-cloud.md");
 export const ANTIGRAVITY_CLOUD_RELPATH = path.join(".agents", "plugins", "bkit", "bkit-cloud.md");
+/** The generated guide of each cloud host. */
+export const CLOUD_GUIDE_RELPATHS = {
+    claude: CLAUDE_CLOUD_RELPATH,
+    cursor: CURSOR_CLOUD_RELPATH,
+    codex: CODEX_CLOUD_RELPATH,
+    antigravity: ANTIGRAVITY_CLOUD_RELPATH,
+};
+/**
+ * The keys file beside `host`'s guide. bkit's guards treat any `.env.*` name as a secrets file
+ * and refuse an agent's first read of it.
+ */
+export function cloudKeysRelpath(host) {
+    return path.join(path.dirname(CLOUD_GUIDE_RELPATHS[host]), ".env.bkit-cloud");
+}
+/** What the install and upgrade logs say of a guide they wrote. */
+export function cloudGuideLogNote(host) {
+    return `gitignored; its keys are in ${cloudKeysRelpath(host)}`;
+}
 // Session-hijack keys: exporting these into a cloud env redirects Claude Code's
 // OWN model calls onto API-key billing instead of the user's subscription
-// (`.bkit/cloud.md` § Tokens by session type). Always dropped from the paste block.
+// (`.bkit/cloud.md` § Tokens by session type). Always dropped from the keys file.
 export const SESSION_HIJACK_KEYS = [
     "ANTHROPIC_API_KEY",
     "BKIT_ANTHROPIC_API_KEY",
@@ -41,7 +59,7 @@ export const SESSION_HIJACK_KEYS = [
 ];
 // Router-only keys: used by a router job as a repo Actions secret, never by a cloud agent
 // session. Pasting them would hand a paid key to every session that reads untrusted issue /
-// PR text. Always dropped from the paste block.
+// PR text. Always dropped from the keys file.
 export const ROUTER_ONLY_KEYS = ["BKIT_OPENAI_API_KEY"];
 // bkit baseline env-var NAMES every cloud environment needs, whatever the tracker:
 // `gh` and the GitHub MCP server read BKIT_GH_TOKEN on every host. Emitted as a
@@ -164,7 +182,7 @@ export function parseDotenv(content) {
  * Resolve the cloud env-var set by following the consumer's `.envrc`. Later dotenv
  * sources override earlier (direnv last-wins); direct `export`s win over files.
  * Applies `.envrc` unsets, then drops session-hijack keys. Returns empty when no
- * `.envrc` exists — the caller still emits a usable placeholder doc.
+ * `.envrc` exists — the keys file then holds only the baseline placeholder.
  */
 export function resolveCloudEnvVars(cwd) {
     const res = {
@@ -238,8 +256,6 @@ export function resolveCloudEnvVars(cwd) {
     }
     return res;
 }
-/** Holds the fingerprint of the pasted network list, for each host's setup to compare. */
-const FINGERPRINT_KEY = "BKIT_CLOUD_ALLOWLIST_FINGERPRINT";
 /**
  * `value` as the host's `.env` field takes it: quoted when a reader would cut it at `#`,
  * strip its spaces or outer quotes, or end it at a line break. Null when the field cannot
@@ -262,12 +278,10 @@ function uncarriedKeys(host, res) {
 /**
  * Split the resolved keys by what a cloud session needs. Needed: the configured tracker's
  * tokens and every key without the `BKIT_` prefix (the repo's own app keys). Optional: every
- * other `BKIT_` key. A `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` from an env file is left out,
- * because {@link renderCloudEnvBlock} writes the current one.
+ * other `BKIT_` key.
  */
 function splitCloudEnvKeys(res) {
     const values = new Map(res.included);
-    values.delete(FINGERPRINT_KEY);
     for (const [name, placeholder] of BASELINE_TOKEN_PLACEHOLDERS) {
         if (res.placeholders.includes(name))
             values.set(name, placeholder);
@@ -282,97 +296,114 @@ function splitCloudEnvKeys(res) {
         optional: rest.filter(([key]) => key.startsWith("BKIT_")),
     };
 }
-/** `pairs` as a fenced `.env` block; every value is one that `host` can carry. */
-function dotenvFence(host, pairs) {
-    const lines = pairs.map(([k, v]) => `${k}=${encodeEnvValue(host, v)}`);
-    return "```dotenv\n" + lines.join("\n") + "\n```";
+/** {@link splitCloudEnvKeys} without the keys whose value `host` cannot carry. */
+function carriedCloudEnvKeys(host, res) {
+    const uncarried = uncarriedKeys(host, res);
+    const { needed, optional } = splitCloudEnvKeys(res);
+    const carried = ([key]) => !uncarried.includes(key);
+    return { needed: needed.filter(carried), optional: optional.filter(carried) };
+}
+/** Render `host`'s keys file: `.env` lines under `# Needed` and, when there are any, `# Optional`. */
+export function renderCloudKeysFile(host, res) {
+    const { needed, optional } = carriedCloudEnvKeys(host, res);
+    const section = (heading, pairs) => `# ${heading}\n` + pairs.map(([k, v]) => `${k}=${encodeEnvValue(host, v)}\n`).join("");
+    return (section("Needed", needed) + (optional.length === 0 ? "" : `\n${section("Optional", optional)}`));
+}
+/**
+ * Write `host`'s keys file, 0600 from its first byte: the old file is unlinked and a new one
+ * created, so neither a wider mode nor an open handle on the old one reaches the new values.
+ * Writes nothing where git would pick the file up, for example when bkit's `.gitignore` block
+ * is damaged, and says so. Never logs a value.
+ */
+function writeCloudKeysFile(cwd, host, res) {
+    const rel = cloudKeysRelpath(host);
+    // 0 = ignored, 1 = not ignored or tracked; anything else = no git repo here.
+    if (spawnSync("git", ["check-ignore", "-q", rel], { cwd }).status === 1) {
+        console.warn(`[bkit] ${rel} not written, because git does not ignore it. Repair the bkit block in .gitignore (one bkit:start and one bkit:end line), run \`git rm --cached ${rel}\` if git tracks the file, then run \`bkit upgrade\`.`);
+        return;
+    }
+    const abs = path.join(cwd, rel);
+    fs.mkdirSync(path.dirname(abs), { recursive: true });
+    fs.rmSync(abs, { force: true });
+    fs.writeFileSync(abs, renderCloudKeysFile(host, res), { mode: 0o600, flag: "wx" });
 }
 /** Who can read a pasted key, as each host's docs put it. */
 const CLOUD_KEY_READERS = {
-    claude: "Anyone who uses this environment can read the keys\n" +
-        "you paste into it, and so can the commands that Claude runs.",
-    cursor: "Cursor's docs say that only the person who runs the\n" +
-        "Cloud Agent can see a secret. Every program that the agent runs can read it too.",
-    codex: "Every program in the environment can read the keys\n" +
-        "you paste into it, so anyone who can start a task in this environment can have them printed.\n" +
-        "**Privacy** > **Who can use** sets who that is.",
-    antigravity: "Code and commands that run in the environment can read\n" +
-        "the keys you paste into it. Google's docs do not say who else can.",
+    claude: "Anyone who uses this environment can read the keys, and so can the commands that\nClaude runs.",
+    cursor: "Cursor's docs say that only the person who runs the Cloud Agent can see a secret. Every\n" +
+        "program that the agent runs can read it too.",
+    codex: "Every program in the environment can read the keys, so anyone who can start a task in this\n" +
+        "environment can have them printed. Choose who that is under **Privacy** > **Who can use**.",
+    antigravity: "Code and commands that run in the environment can read the keys. Google's docs do not say\n" +
+        "who else can.",
 };
 /**
- * Render the `@@CLOUD_ENV_VARS@@` region: one `.env`-format paste block for the needed keys
- * and, when there are any, one for the optional keys. The needed block opens with
- * `fingerprint`, the stamp of the network list that the same document prints, or null when
- * the document prints none.
+ * Render the `@@CLOUD_ENV_VARS@@` region: which lines of the keys file to paste. It names the
+ * keys and never a value.
  */
-export function renderCloudEnvBlock(host, res, fingerprint) {
-    const split = splitCloudEnvKeys(res);
-    const uncarried = uncarriedKeys(host, res);
-    const needed = split.needed.filter(([key]) => !uncarried.includes(key));
-    const optional = split.optional.filter(([key]) => !uncarried.includes(key));
-    const stamp = fingerprint === null ? [] : [[FINGERPRINT_KEY, fingerprint]];
-    if (host === "codex")
-        stamp.push(["NODE_USE_ENV_PROXY", "1"]);
-    return ("The first check of this environment needs no keys, so you can leave the keys out until it\n" +
-        `passes. ${CLOUD_KEY_READERS[host]}\n\n` +
-        "### Needed\n\n" +
-        (fingerprint === null
-            ? ""
-            : `\`${FINGERPRINT_KEY}\` is not a key. It lets the setup warn you when the\n` +
-                "network list you pasted is out of date.\n\n") +
-        (host === "codex"
-            ? "`NODE_USE_ENV_PROXY` is not a key. Without it, a Node program that downloads something\n" +
-                "itself skips Codex's proxy and fails.\n\n"
-            : "") +
-        dotenvFence(host, [...stamp, ...needed]) +
+export function renderCloudEnvBlock(host, res) {
+    const { needed, optional } = carriedCloudEnvKeys(host, res);
+    const names = (pairs) => fmtList(pairs.map(([key]) => key));
+    return (`Open \`${cloudKeysRelpath(host)}\` in your own editor and paste:\n\n` +
+        `- Every line under \`# Needed\`: ${names(needed)}.\n` +
         (optional.length === 0
             ? ""
-            : "\n\n### Optional\n\n" +
-                "bkit runs without these. Paste only the ones your cloud sessions use.\n\n" +
-                dotenvFence(host, optional)));
+            : `- From \`# Optional\`, only the lines that your cloud sessions use: ${names(optional)}.\n`) +
+        "\nLeave out the comment lines, which start with `#`. The cloud machine does not get your local\n" +
+        "direnv variables, your user-level pnpm token or your GitHub Actions secrets.\n\n" +
+        "The first check of this environment needs no keys, so you can leave them out until it passes.\n" +
+        CLOUD_KEY_READERS[host]);
 }
 function fmtList(items) {
     return items.map((x) => `\`${x}\``).join(", ");
 }
-/** Render the markdown notes under the env-var block (transparency for what was dropped). */
+/**
+ * Render the markdown notes under the keys step: what is missing or was left out, by name. It
+ * ends in a bullet list, which each host's template continues.
+ */
 export function renderCloudEnvNotes(host, res) {
     const found = new Set([...res.included.map(([key]) => key), ...res.placeholders]);
-    const missing = res.trackerTokens.filter((key) => !found.has(key));
-    const missingNote = missing.length === 0
-        ? ""
-        : `- **Needed but not found:** ${fmtList(missing)} — the tracker this repo uses reads it. Set it in your env files, then run \`bkit upgrade\`.`;
-    if (!res.hasEnvrc) {
-        return ("_No `.envrc` found — the block above lists only the bkit baseline token names as " +
-            "placeholders. Copy `.bkit/templates/.envrc` to the repo root, fill the files it sources, " +
-            "and re-run to inline real values._" +
-            (missingNote === "" ? "" : `\n\n${missingNote}`));
-    }
-    const bullets = missingNote === "" ? [] : [missingNote];
-    if (res.placeholders.length) {
-        bullets.push(`- **Fill in (absent from your env files):** ${fmtList(res.placeholders)} — placeholder values above.`);
-    }
-    if (res.unset.length) {
-        bullets.push(`- **Dropped — \`.envrc\` unsets these:** ${fmtList(res.unset)} — kept out of the cloud env by design.`);
-    }
-    if (res.hijackDropped.length) {
-        bullets.push(`- **Dropped — session-billing hijack:** ${fmtList(res.hijackDropped)} — would redirect the agent's own model calls onto API-key billing instead of your subscription.`);
-    }
-    if (res.routerOnlyDropped.length) {
-        bullets.push(`- **Dropped — router-only secret:** ${fmtList(res.routerOnlyDropped)} — set it as a repo Actions secret; no cloud agent session needs it.`);
-    }
-    if (res.emptySkipped.length) {
-        bullets.push(`- **Empty in source (skipped):** ${fmtList(res.emptySkipped)}`);
-    }
-    if (res.unclosedSkipped.length) {
-        bullets.push(`- **Left out — a quote never closes:** ${fmtList(res.unclosedSkipped)} — close it in your env files, then run \`bkit upgrade\`.`);
-    }
     const uncarried = uncarriedKeys(host, res);
-    if (uncarried.length) {
-        bullets.push(`- **Left out — this block cannot carry the value:** ${fmtList(uncarried)} — it spans several lines, or mixes both kinds of quote. Store it on one line in your env files, for example as base64 that your app decodes, then run \`bkit upgrade\`.`);
-    }
     const carried = res.included.length - uncarried.length;
-    const header = `_${carried} var${carried === 1 ? "" : "s"} resolved${res.sources.length ? ` from ${fmtList(res.sources)}` : ""}._`;
-    return bullets.length ? `${header}\n\n${bullets.join("\n")}` : header;
+    const header = res.hasEnvrc
+        ? `The keys file holds ${carried} key${carried === 1 ? "" : "s"}${res.sources.length ? ` from ${fmtList(res.sources)}` : ""}. After you change an env file, run \`bkit upgrade\` to write it again.`
+        : "No `.envrc` found, so the keys file holds only a placeholder. Copy `.bkit/templates/.envrc` to " +
+            "the repo root, fill in the env files it loads, then run `bkit upgrade`.";
+    const notes = [
+        [
+            "Needed but not found",
+            res.trackerTokens.filter((key) => !found.has(key)),
+            " Your tracker needs it. Set it in your env files.",
+        ],
+        [
+            "Fill in",
+            res.hasEnvrc ? res.placeholders : [],
+            " The keys file holds a placeholder. Set the value in your env files.",
+        ],
+        ["Left out, because `.envrc` unsets it", res.unset, ""],
+        [
+            "Left out, because it would bill the agent's model calls to an API key instead of your subscription",
+            res.hijackDropped,
+            "",
+        ],
+        [
+            "Left out, because no cloud session needs it",
+            res.routerOnlyDropped,
+            " Set it as a repo Actions secret.",
+        ],
+        ["Left out, because it is empty", res.emptySkipped, ""],
+        ["Left out, because a quote never closes", res.unclosedSkipped, " Close it in your env files."],
+        [
+            "Left out, because this host's field cannot carry the value",
+            uncarried,
+            " The value spans several lines, or mixes both kinds of quote. Store it on one line in your env files, for example as base64 that your app decodes.",
+        ],
+    ];
+    const bullets = notes
+        .filter(([, keys]) => keys.length > 0)
+        .map(([label, keys, action]) => `- **${label}:** ${fmtList(keys)}.${action}`);
+    bullets.push("- The permissions that `BKIT_GH_TOKEN` needs are in `.bkit/cloud.md` § `BKIT_GH_TOKEN` — token permissions.");
+    return `${header}\n\n${bullets.join("\n")}`;
 }
 /** Parse the pnpm `X.Y.Z` from `package.json` `packageManager` ("" if absent/non-pnpm). */
 export function resolveConsumerPnpm(cwd) {
@@ -588,10 +619,9 @@ function extractConsumerListBlock(cwd, tag) {
     return entries;
 }
 /**
- * Cloud network-allowlist domains the consumer declared in `allowed-domains` blocks
- * (one registrable domain per line). Stack-agnostic: bkit hardcodes no domains — the
- * consumer declares which log-backend / API / app hosts their cloud sessions must
- * reach. Returns declared entries verbatim (pre-expansion), in order.
+ * Network-allowlist domains the consumer declared in `allowed-domains` blocks (one
+ * registrable domain per line). Stack-agnostic: bkit hardcodes no domains — the
+ * consumer declares which log-backend / API / app hosts their agents reach. Returns declared entries verbatim (pre-expansion), in order.
  */
 export function extractAllowedDomains(cwd) {
     return extractConsumerListBlock(cwd, "allowed-domains");
@@ -607,8 +637,8 @@ export function extractMcpServers(cwd) {
 }
 /**
  * Expand each declared registrable domain to BOTH the apex and a `*.` wildcard so the
- * WHOLE domain is allowlisted — the egress proxy matches apex and subdomains
- * separately, so `inngest.com` alone misses `api.inngest.com` and vice-versa. A
+ * WHOLE domain is allowlisted — Claude's `WebFetch(domain:…)` rules match apex and
+ * subdomains separately, so `inngest.com` alone misses `api.inngest.com` and vice-versa. A
  * consumer entry already written as `*.x` is normalised to its apex `x` first, then
  * both forms are emitted. Grouped apex-then-wildcard per domain, domains sorted.
  */
@@ -628,8 +658,8 @@ export function isIpLiteral(host) {
  * throws and carries no `try` / `catch`; an unparseable value contributes nothing.
  *
  * Contributes nothing for an empty host, `localhost` and its subdomains, an IP
- * literal, and any host of fewer than two labels: none of those is reachable through
- * a cloud egress allowlist. Everything else collapses to its last two labels.
+ * literal, and any host of fewer than two labels: none of those belongs on a network
+ * allowlist. Everything else collapses to its last two labels.
  *
  * The collapse is the naive last-two-labels rule. Multi-label public suffixes and
  * shared-tenant apexes are a DENY at authoring time in the registry gate test, never a
@@ -667,12 +697,6 @@ export function deriveEgressEntries(rows) {
  * `allowed-domains` block (after `<!-- bkit:end -->`) via {@link resolveNetworkAllowlist}.
  */
 export const BKIT_SHIPPED_NETWORK_DOMAINS = deriveEgressEntries(BKIT_EGRESS_SOURCES).bases;
-/**
- * The exact hostnames behind {@link BKIT_SHIPPED_NETWORK_DOMAINS}. Consumers of the
- * base list allowlist a whole domain; this is the narrower set, for surfaces that
- * match a literal host.
- */
-export const BKIT_SHIPPED_NETWORK_HOSTS = deriveEgressEntries(BKIT_EGRESS_SOURCES).hosts;
 /**
  * Apex-only unique bases from an expanded (apex + `*.`) domain list.
  *
@@ -683,7 +707,7 @@ export function networkAllowlistBases(expanded) {
     return [...new Set(expanded.map((d) => d.replace(/^\*\./, "").trim()).filter(Boolean))].sort();
 }
 /**
- * Local + cloud network allowlist: stack-agnostic tooling defaults ∪ consumer
+ * The network allowlist the guard hooks read: stack-agnostic tooling defaults ∪ consumer
  * `allowed-domains` from `.agents/context.md` (after `<!-- bkit:end -->`), each as
  * apex + `*.` wildcard. Empty consumer block ⇒ tooling hosts only — no Vercel/etc.
  */
@@ -735,77 +759,6 @@ function writeGeneratedJson(cwd, rel, doc, dryRun) {
     }
     return true;
 }
-/**
- * 8-hex fingerprint of an entry list, sorted and de-duplicated. With no argument it
- * covers the DERIVED egress set only — bases and hosts, never the consumer union;
- * editing `allowed-domains` never moves it, editing a registry row does. Pass an entry
- * list to stamp that exact list (`.bkit/allowlist.json` and the Claude, Cursor and
- * Codex paste notes).
- */
-export function egressFingerprint(entries) {
-    const set = entries ?? [...BKIT_SHIPPED_NETWORK_DOMAINS, ...BKIT_SHIPPED_NETWORK_HOSTS];
-    return sha256([...new Set(set)].sort().join("\n")).slice(0, 8);
-}
-/**
- * The "where these came from" clause of a network list's count note. A declared entry
- * bkit already ships adds nothing to the list, so it counts once, as shipped, and the
- * clause names how many declared entries that was. `declared` and `shipped` are in the
- * list's own unit: apex bases for the Claude list, exact hosts for Cursor and Codex.
- */
-function networkSourceCounts(declared, shipped) {
-    const shippedSet = new Set(shipped);
-    const declaredSet = new Set(declared);
-    const added = [...declaredSet].filter((d) => !shippedSet.has(d)).length;
-    const overlap = declaredSet.size - added;
-    return (`${shippedSet.size} from bkit's shipped egress registry and ${added} more from ` +
-        "`allowed-domains` in `.agents/context.md`" +
-        (overlap > 0 ? ` (${overlap} of its ${declaredSet.size} entries already shipped)` : ""));
-}
-/**
- * How the printed fingerprint is used: which section's paste block carries it, which
- * `.bkit/allowlist.json` field records it, and what compares the two.
- */
-function fingerprintNote(section, field, checker) {
-    return (`\n\nThe paste block in § ${section} carries this value as \`${FINGERPRINT_KEY}\`, and ` +
-        `\`.bkit/allowlist.json\` records it as \`${field}\`. ${checker} compares the two and ` +
-        "warns on a mismatch, then continues. The value is an operator assertion that you pasted " +
-        "this list: the list in the dashboard itself stays unverified. After any " +
-        "`allowed-domains` change, run `bkit upgrade`, then paste the list and the variable again.");
-}
-/**
- * Render the `@@CLOUD_NETWORK_ALLOWLIST@@` region — the whole `## Network access`
- * body. Always asks for **Limited** with a pasted list: the list is the derived shipped
- * bases union whatever the consumer declared, so it is never empty and there is no
- * zero-declaration branch. Declaring nothing narrows the list, it does not change the
- * instruction.
- */
-export function renderCloudNetworkAllowlist(cwd) {
-    const declared = extractAllowedDomains(cwd);
-    const domains = resolveNetworkAllowlist(cwd);
-    const declaredNote = declared.length === 0
-        ? "\n\n_No `allowed-domains` block is declared in `.agents/context.md`. The list above is\n" +
-            "bkit's own shipped hosts. If you run cloud `/bkit-debug` or e2e against a deployment,\n" +
-            "declare your log-backend + app domains there (apex per line) and they join this list._"
-        : "";
-    return ("Select the **Network access** row.\n\n" +
-        "1. Choose **Limited**.\n" +
-        "2. Leave **Allow package managers** checked. It keeps Anthropic's default list: package\n" +
-        "   registries, GitHub and cloud SDKs.\n" +
-        "3. Paste this list into **Allowed domains**, which takes one domain per line.\n\n" +
-        "```text\n" +
-        domains.join("\n") +
-        "\n```\n\n" +
-        `_${domains.length} entries (${domains.length / 2} domains, each as apex + \`*.\` wildcard): ` +
-        networkSourceCounts(networkAllowlistBases(declared), BKIT_SHIPPED_NETWORK_DOMAINS) +
-        ". Allowlist fingerprint `" +
-        egressFingerprint(domains) +
-        "`._" +
-        declaredNote +
-        fingerprintNote("Environment variables", "fingerprint", "The SessionStart bootstrap") +
-        "\n\nWithout this list, a session cannot reach your app's domains or most log and API hosts, so\n" +
-        "cloud `/bkit-debug` gets no runtime logs and e2e tests cannot reach your deployment.\n" +
-        "**Full** also works, but it lets a session reach any domain.");
-}
 /**
  * Parent directory Claude Code on the web clones a repo into.
  *
@@ -856,23 +809,21 @@ export function renderCloudWorkspaceTrust(cwd) {
  *
  * Unconfigured, the classifier trusts only the working repo and its configured remotes,
  * and `Host containment` defaults to "an ordinary developer machine or CI runner with
- * open internet". These entries name the context-fetch hosts, the egress-allowlisted
- * sandbox, and the session's identity.
+ * open internet". These entries name the context-fetch hosts and the sandbox.
  */
 export function cloudAutoModeEnvironment(cwd) {
     const entries = [
         "$defaults",
         "Host containment: Claude Code runs inside the Claude Code on the web sandbox — a " +
-            "single-tenant container with no neighbouring workloads to reach, and egress " +
-            "restricted to the allowed-domains list configured on that environment. The cloud " +
-            "metadata endpoint is not used and should stay unreachable. The only credentials " +
+            "single-tenant container with no neighbouring workloads to reach, and with open internet access. " +
+            "The cloud metadata endpoint is not used and should stay unreachable. The only credentials " +
             "in the session are the environment variables set in the Claude app, so nothing " +
             "should ever request credentials belonging to the host itself.",
     ];
     const bases = networkAllowlistBases(resolveNetworkAllowlist(cwd));
     if (bases.length > 0) {
-        entries.push(`Trusted internal domains: ${bases.join(", ")} — all on the egress allowlist for ` +
-            "this environment, rendered from declarations in this repository, and the hosts " +
+        entries.push(`Trusted internal domains: ${bases.join(", ")} — the network allowlist this ` +
+            "repository declares, and the hosts " +
             "context-fetch blocks read logs and diagnostics from during /bkit-debug.");
     }
     // Apostrophes would terminate the single-quoted `--argjson` literal in the generated
@@ -955,9 +906,8 @@ const GUARD_MISSING_NOTE = {
  */
 export function renderCloudFinalCheck(host, cwd) {
     const pnpm = resolveConsumerPnpm(cwd);
-    const orImage = (tool) => `\`${toolchainVersion(tool)}\`, or the version the machine image already had`;
-    return `Paste this message into a new session in the environment. The check needs no keys and
-changes nothing.
+    const orImage = (tool) => `\`${toolchainVersion(tool)}\`, or the version that the machine image already had`;
+    return `Paste this message into a new session in the environment:
 
 \`\`\`text
 Check this machine and change nothing. A failure is a result: report it and go on to the next command. Run each command on its own, from the repo root, and show me its exact output.
@@ -978,56 +928,161 @@ If something refuses command 9, quote the refusal word for word and do not try a
 <!-- prettier-ignore -->
 | Command | Good result |
 | --- | --- |
-| 1. \`node --version\` | \`v${toolchainVersion("NODE")}\`. An older version means that the session finds the image's own Node before the one that this setup installed. |
+| 1. \`node --version\` | \`v${toolchainVersion("NODE")}\`. An older version means that the session finds the image's own Node first. |
 | 2. \`vale --version\` | ${orImage("VALE")}. |
 | 3. \`gh --version\` | ${orImage("GH")}. |
 | 4. \`jq --version\` | ${orImage("JQ")}. |
 | 5. \`pnpm -v\` | ${pnpm === "" ? "The version that `packageManager` in `package.json` names" : `\`${pnpm}\``}. |
 | 6. \`pnpm exec bkit help\` | The first line starts with \`bkit\`. |
-| 7. \`ls .husky/…\` | Both files are listed. If \`.husky/pre-push\` is missing, this repo has no pre-push hook. If only \`.husky/_/pre-push\` is missing, the repo install did not turn the hook on, and a push skips its checks. |
+| 7. \`ls .husky/…\` | Both files are listed. If \`.husky/pre-push\` is missing, this repo has no pre-push hook. If only \`.husky/_/pre-push\` is missing, a push skips its checks, because the repo install did not turn the hook on. |
 | 8. \`cat .bkit/.unavailable\` | No such file. If the file exists, each line names a tool whose setup failed, and why. |
-| 9. \`git config …\` | A refusal that names \`${GUARD_NAME[host]}\`, which shows that bkit's agent hooks run. Any other answer (a value, nothing, or a refusal in other words) does not show it: review that session's changes as unguarded.${GUARD_MISSING_NOTE[host]} |`;
+| 9. \`git config …\` | A refusal that names \`${GUARD_NAME[host]}\`, which shows that bkit's agent hooks run. After any other answer (a value, nothing, or a refusal in other words), review that session's changes as unguarded.${GUARD_MISSING_NOTE[host]} |`;
+}
+/** Who does which step of a host's setup when an agent drives the browser, in the guide's order. */
+const AGENT_ROUTE = {
+    claude: {
+        site: "claude.ai",
+        keysSection: "§ 4",
+        agent: "creates the environment, sets the network access, pastes the setup script, runs the check and records the environment's ID in `package.json`",
+        person: [
+            "Sign in.",
+            "Paste the keys (§ 4), then select **Add environment** (§ 5).",
+            "Pick the environment with `/remote-env` in your terminal (§ 6).",
+        ],
+    },
+    cursor: {
+        site: "cursor.com",
+        keysSection: "§ 4",
+        agent: "checks the two setup files, creates the environment, sets the network access, waits for the Build, runs the check and records the environment's ID in `package.json`",
+        person: [
+            "Sign in.",
+            "Agree to the network change (§ 3), which covers your whole account.",
+            "Paste and save the keys (§ 4).",
+        ],
+    },
+    codex: {
+        site: "chatgpt.com",
+        keysSection: "§ 5",
+        agent: "creates the environment, pastes the install script, sets the network access, adds `NODE_USE_ENV_PROXY`, publishes, records the environment's ID in `package.json` and runs the check",
+        person: [
+            "Sign in.",
+            "Give the GitHub app access to this repo (§ 1), and connect GitHub if ChatGPT prompts you (§ 2).",
+            "Choose who may use the environment, under **Privacy** > **Who can use** (§ 5).",
+            "Paste and save the keys (§ 5).",
+        ],
+    },
+    antigravity: {
+        site: "antigravity.google.com",
+        keysSection: "§ 4",
+        agent: "creates the project, pastes the setup script and runs the check",
+        person: [
+            "Sign in with a personal Google Account (§ 1).",
+            "Connect GitHub (§ 2).",
+            "Paste and save the keys (§ 4).",
+            "Choose the permission preset, which sets how much the agent may do without asking (§ 6).",
+        ],
+    },
+};
+/**
+ * Render the `@@CLOUD_AGENT_ROUTE@@` region: who does what when an agent with browser control
+ * does the setup, and the message that starts it.
+ */
+export function renderCloudAgentRoute(host) {
+    const { site, keysSection, agent, person } = AGENT_ROUTE[host];
+    return `## Let an agent do the setup
+
+An agent on this machine that can control a browser where you are signed in to ${site} can do this
+setup. It does not need computer control.
+
+The agent ${agent}. Your steps:
+
+${person.map((step) => `- ${step}`).join("\n")}
+
+Paste this message to the agent:
+
+\`\`\`text
+Set up this repo's cloud environment in the browser where I am signed in. Follow ${CLOUD_GUIDE_RELPATHS[host]} in order.
+
+- Stop at each step that it lists under "Your steps", tell me what to do, and wait until I say that it is done.
+- NEVER open ${cloudKeysRelpath(host)}, which holds live keys. I paste them myself in ${keysSection}.
+- NEVER read or take a screenshot of a page while it shows key values.
+- At the end, report the result of each check command and every place where the screen differed from the guide.
+\`\`\``;
 }
 /**
- * Generate `.claude/bkit-cloud.md` — a copy-paste-ready Claude Code on the web setup doc
- * with the env-var block resolved to REAL VALUES from the consumer's `.envrc`.
+ * Generate `host`'s two cloud files from its template: the keys file and the guide. Both are
+ * UNTRACKED (not in any WriteSet / manifest / canonicalHashes), so they never enter `bkit check`
+ * drift or the upgrade template walk: their content is machine-local and expected to differ.
+ * Install (the host module) and upgrade share this, so a rotated secret or a version bump reaches
+ * both files either way. Callers MUST guard on `!dryRun` (never write secrets during `bkit check` /
+ * `--dry-run`), on the host being installed, and run it after `.gitignore` is written. Returns
+ * false when the template is absent.
  *
- * The file is gitignored + chmod 600 and holds live secrets: it is UNTRACKED (not
- * pushed to any WriteSet / manifest / canonicalHashes) so it never enters `bkit
- * check` drift or the upgrade template walk — its values are machine-local and
- * expected to differ. Shared by install (runClaudeModule) and upgrade so a rotated
- * secret or version bump reaches the doc either way. Callers MUST guard on
- * `!dryRun` (never write secrets during `bkit check` / `--dry-run`) and on the
- * claude host being installed. Returns true when a file was written (false when the
- * template is absent). Never logs the resolved values.
+ * Each region renders only when the host's template holds its sentinel.
  */
-export function writeClaudeCloudDoc(cwd, tokens) {
-    const src = path.join(getSharedRoot(), ".claude", "bkit-cloud.md");
+function writeCloudFiles(host, cwd, tokens) {
+    const rel = CLOUD_GUIDE_RELPATHS[host];
+    const src = path.join(getSharedRoot(), rel);
     if (!fs.existsSync(src))
         return false;
     const res = resolveCloudEnvVars(cwd);
-    // UTC day drives the cache-bust; renderCloudCacheBust reads the PRIOR dst below to
-    // continue the per-day counter, before dst is overwritten.
+    writeCloudKeysFile(cwd, host, res);
+    // UTC day drives the cache-bust; renderCloudCacheBust reads the PRIOR guide to continue the
+    // per-day counter, before the guide is overwritten.
     const today = new Date().toISOString().slice(0, 10);
-    // Function-form replacers: resolved secret values may contain `$`, which a string
-    // replacement would interpret ($&, $1, …).
-    const content = applyTokens(fs.readFileSync(src, "utf-8"), tokens)
-        .replace(TOOLCHAIN_MARKER_LINE, "")
-        .replace(/@@CLOUD_CACHE_BUST@@/g, () => renderCloudCacheBust(cwd, today))
-        .replace(/@@CLOUD_NETWORK_ALLOWLIST@@/g, () => renderCloudNetworkAllowlist(cwd))
-        .replace(/@@CLOUD_WORKSPACE_TRUST@@/g, () => renderCloudWorkspaceTrust(cwd))
-        .replace(/@@CLOUD_USER_SETTINGS@@/g, () => renderCloudUserSettings(cwd))
-        .replace(/@@CLOUD_COREPACK@@/g, () => renderCorepackLine(cwd))
-        .replace(/@@CLOUD_CONTEXT_FETCH_PROVISION@@/g, () => renderCloudContextFetchProvision(cwd))
-        .replace(/@@CLOUD_ENV_VARS@@/g, () => renderCloudEnvBlock("claude", res, egressFingerprint(resolveNetworkAllowlist(cwd))))
-        .replace(/@@CLOUD_ENV_NOTES@@/g, () => renderCloudEnvNotes("claude", res))
-        .replace(/@@CLOUD_FINAL_CHECK@@/g, () => renderCloudFinalCheck("claude", cwd));
-    const dst = path.join(cwd, CLAUDE_CLOUD_RELPATH);
+    const regions = {
+        "@@CLOUD_AGENT_ROUTE@@": () => renderCloudAgentRoute(host),
+        "@@CLOUD_CACHE_BUST@@": () => renderCloudCacheBust(cwd, today),
+        "@@CLOUD_WORKSPACE_TRUST@@": () => renderCloudWorkspaceTrust(cwd),
+        "@@CLOUD_USER_SETTINGS@@": () => renderCloudUserSettings(cwd),
+        "@@CLOUD_TOOLCHAIN@@": () => extractCloudToolchainScript(),
+        "@@CLOUD_COREPACK@@": () => renderCorepackLine(cwd),
+        "@@CLOUD_CONTEXT_FETCH_PROVISION@@": () => renderCloudContextFetchProvision(cwd),
+        "@@CLOUD_ENV_VARS@@": () => renderCloudEnvBlock(host, res),
+        "@@CLOUD_ENV_NOTES@@": () => renderCloudEnvNotes(host, res),
+        "@@CLOUD_FINAL_CHECK@@": () => renderCloudFinalCheck(host, cwd),
+        "@@CURSOR_CONTEXT_FETCH@@": () => renderCursorContextFetchProvision(cwd),
+    };
+    let content = applyTokens(fs.readFileSync(src, "utf-8"), tokens).replace(TOOLCHAIN_MARKER_LINE, "");
+    // Function-form replacers: a rendered script holds `$`, which a string replacement would
+    // interpret ($&, $1, …).
+    for (const [sentinel, render] of Object.entries(regions)) {
+        content = content.replaceAll(sentinel, () => render());
+    }
+    const dst = path.join(cwd, rel);
     fs.mkdirSync(path.dirname(dst), { recursive: true });
     fs.writeFileSync(dst, content, "utf-8");
     fs.chmodSync(dst, 0o600);
     return true;
 }
+/**
+ * Claude Code on the web: a pasted setup script plus the network access and the variables.
+ * See {@link writeCloudFiles}.
+ */
+export function writeClaudeCloudDoc(cwd, tokens) {
+    return writeCloudFiles("claude", cwd, tokens);
+}
+/**
+ * Cursor Cloud Agents: the toolchain lives in the committed `.cursor/Dockerfile` and
+ * `.cursor/environment.json`, so the guide carries no script. See {@link writeCloudFiles}.
+ */
+export function writeCursorCloudDoc(cwd, tokens) {
+    return writeCloudFiles("cursor", cwd, tokens);
+}
+/**
+ * Codex Cloud: a pasted **Install script** that also installs the repo's dependencies.
+ * See {@link writeCloudFiles}.
+ */
+export function writeCodexCloudDoc(cwd, tokens) {
+    return writeCloudFiles("codex", cwd, tokens);
+}
+/**
+ * Antigravity Remote Agents: a project **Setup script** that also installs the repo's
+ * dependencies. See {@link writeCloudFiles}.
+ */
+export function writeAntigravityCloudDoc(cwd, tokens) {
+    return writeCloudFiles("antigravity", cwd, tokens);
+}
 /**
  * Render the `@@CURSOR_CONTEXT_FETCH@@` region of `.cursor/bkit-cloud.md`: the consumer's
  * `context-fetch:provision` recipes by name, or "" when none are enabled. On Claude and
@@ -1043,191 +1098,11 @@ export function renderCursorContextFetchProvision(cwd) {
     if (blocks.length === 0)
         return "";
     const names = blocks.map(({ name }, i) => `\`${name === "" ? `#${i + 1}` : name}\``);
-    return ("\n## Context-fetch CLIs (parity with the Claude setup script)\n\n" +
-        `Your \`.agents/context.md\` declares these provision recipes: ${names.join(", ")}. The\n` +
-        "`install` command in `.cursor/environment.json` runs them in each Build, after\n" +
-        "`pnpm install`, by ending with:\n\n" +
+    return ("\n## Context-fetch CLIs\n\n" +
+        `\`.agents/context.md\` declares these provision recipes: ${names.join(", ")}. Each Build runs\n` +
+        "them if the `install` command in `.cursor/environment.json` ends with:\n\n" +
         "```bash\n" +
         "&& pnpm exec bkit context provision\n" +
         "```\n\n" +
-        "A recipe that fails is named in the install log and listed in `.bkit/.unavailable`\n" +
-        "for the agent; the install still succeeds.\n");
-}
-/**
- * Cursor and Codex allowlist entries: bkit's shipped HOSTS listed exactly, and each
- * declared `allowed-domains` entry bkit does not already ship listed as the domain and
- * its `*.` wildcard, sorted by name.
- */
-export function resolveWidenedNetworkAllowlist(cwd) {
-    const declared = extractAllowedDomains(cwd);
-    const names = [...new Set([...BKIT_SHIPPED_NETWORK_HOSTS, ...declared])].sort();
-    const shipped = new Set(BKIT_SHIPPED_NETWORK_HOSTS);
-    const widened = (n) => declared.includes(n) && !shipped.has(n);
-    return names.flatMap((n) => (widened(n) ? [n, `*.${n}`] : [n]));
-}
-/**
- * The Cursor and Codex allowlist: the fenced paste block and the notes under it. bkit's
- * shipped HOSTS are listed exactly; each declared `allowed-domains` entry bkit does not
- * already ship is listed as the domain and its `*.` wildcard, like the Claude side, since
- * the CLIs and APIs a consumer declares call subdomains (`api.vercel.com` under
- * `vercel.com`). A declared {@link MULTI_TENANT_APEXES} entry is widened the same way,
- * with a note that its wildcard reaches every tenant on the platform, the exfiltration
- * path Cursor's docs warn about.
- */
-function renderWidenedNetworkList(cwd, section, checker) {
-    const declared = extractAllowedDomains(cwd);
-    const names = [...new Set([...BKIT_SHIPPED_NETWORK_HOSTS, ...declared])].sort();
-    const entries = resolveWidenedNetworkAllowlist(cwd);
-    const shared = [...new Set(declared)].filter((d) => MULTI_TENANT_APEXES.includes(d));
-    const sharedNote = shared.length === 0
-        ? ""
-        : `\n\n${shared.map((d) => `\`${d}\``).join(", ")}: shared by many tenants, so the ` +
-            "`*.` wildcard reaches every tenant on it. To narrow it, declare the exact hosts you " +
-            `call there instead (e.g. \`<name>.${shared[0]}\`).`;
-    return ("```text\n" +
-        entries.join("\n") +
-        "\n```\n\n" +
-        `_${entries.length} entries (${names.length} hosts and domains, each declared domain ` +
-        "also as a `*.` wildcard): " +
-        networkSourceCounts(declared, BKIT_SHIPPED_NETWORK_HOSTS) +
-        ". Allowlist fingerprint `" +
-        egressFingerprint(entries) +
-        "`._" +
-        sharedNote +
-        fingerprintNote(section, "widenedFingerprint", checker));
-}
-/**
- * Render the `@@CURSOR_NETWORK@@` region — a Cursor environment's egress allowlist, which
- * takes `*.` patterns (Cursor's own default list is written that way).
- */
-export function renderCursorNetworkAllowlist(cwd) {
-    return ("Cursor has one network setting for your whole account, so it applies to every Cloud Agent you\n" +
-        "start, in every repo.\n\n" +
-        "1. On https://cursor.com/dashboard/cloud-agents, select **Permissions**, then find **Network\n" +
-        "   access**. With **Allow all sites**, the agents reach every site: keep it, and skip step 2, if\n" +
-        "   that is what you want.\n" +
-        "2. Else, choose **Defaults + my allowlist**, which keeps Cursor's default domains, and paste\n" +
-        "   this list. It lets cloud `/bkit-debug` and e2e tests reach bkit's own tooling and your app\n" +
-        "   and log backends. With **My allowlist only**, add your package registries yourself.\n\n" +
-        renderWidenedNetworkList(cwd, "Secrets", "The sessionStart hook") +
-        "\n\nA team admin can lock this setting for everyone. The locked setting then wins, so ask the\n" +
-        "admin to add the entries.");
-}
-/**
- * Generate `.cursor/bkit-cloud.md` — the Cursor Cloud Agents analogue of
- * `.claude/bkit-cloud.md`. Both describe the SAME bkit cloud environment; only the
- * mechanics differ. On Claude the doc carries a pasted setup script + network
- * selector; on Cursor the toolchain lives in `.cursor/Dockerfile` + the per-snapshot
- * `.cursor/environment.json` `install` (both committed, nothing to paste), so this doc
- * is narrower: it resolves the **dashboard environment variables** to real values from
- * the consumer's `.envrc` (the same keys as the Claude doc) and
- * surfaces any context-fetch CLIs for parity.
- *
- * Like `.claude/bkit-cloud.md` it is gitignored + chmod 600 and UNTRACKED (never pushed to
- * any WriteSet / manifest / canonicalHashes) — its values are machine-local and
- * expected to differ, so it never enters `bkit check` drift or the upgrade template
- * walk. Shared by install (runCursorModule) and upgrade. Callers MUST guard on
- * `!dryRun` (never write secrets during `bkit check` / `--dry-run`) and on the cursor
- * host being installed. Returns true when a file was written (false when the template
- * is absent). Never logs the resolved values.
- */
-export function writeCursorCloudDoc(cwd, tokens) {
-    const src = path.join(getSharedRoot(), ".cursor", "bkit-cloud.md");
-    if (!fs.existsSync(src))
-        return false;
-    const res = resolveCloudEnvVars(cwd);
-    // Function-form replacers: resolved secret values may contain `$`, which a string
-    // replacement would interpret ($&, $1, …).
-    const content = applyTokens(fs.readFileSync(src, "utf-8"), tokens)
-        .replace(/@@CLOUD_ENV_VARS@@/g, () => renderCloudEnvBlock("cursor", res, egressFingerprint(resolveWidenedNetworkAllowlist(cwd))))
-        .replace(/@@CLOUD_ENV_NOTES@@/g, () => renderCloudEnvNotes("cursor", res))
-        .replace(/@@CLOUD_FINAL_CHECK@@/g, () => renderCloudFinalCheck("cursor", cwd))
-        .replace(/@@CURSOR_NETWORK@@/g, () => renderCursorNetworkAllowlist(cwd))
-        .replace(/@@CURSOR_CONTEXT_FETCH@@/g, () => renderCursorContextFetchProvision(cwd));
-    const dst = path.join(cwd, CURSOR_CLOUD_RELPATH);
-    fs.mkdirSync(path.dirname(dst), { recursive: true });
-    fs.writeFileSync(dst, content, "utf-8");
-    fs.chmodSync(dst, 0o600);
-    return true;
-}
-/**
- * Render the `@@CODEX_NETWORK@@` region — the network controls of a Codex Cloud
- * environment, with the same list as the Cursor doc. Codex's docs describe **Additional
- * allowed domains** as exact hosts (a root domain also allows `www.`) and name no `*.` form,
- * so a list with wildcard entries gets a note on what they may leave blocked.
- */
-export function renderCodexNetworkAllowlist(cwd) {
-    return ("Under **Network access**:\n\n" +
-        "1. Turn **Allow unrestricted internet access** off.\n" +
-        "2. Turn **Allow package manager domains** on.\n" +
-        "3. Paste this list into **Additional allowed domains**. The field takes the whole list\n" +
-        "   at once.\n\n" +
-        renderWidenedNetworkList(cwd, "Environment variables", "The Install script"));
-}
-/**
- * Generate `.codex/bkit-cloud.md` — the Codex Cloud analogue of `.claude/bkit-cloud.md`:
- * the SAME bkit cloud environment, built by Codex's mechanics. Codex runs a pasted
- * **Install script** (like Claude's setup script) plus the environment's variables, so
- * this doc carries the Claude template's pinned toolchain slice
- * ({@link extractCloudToolchainScript}), the consumer's corepack pnpm and context-fetch
- * provision recipes, the `pnpm install`, the
- * network list, and the resolved env block.
- *
- * Gitignored + chmod 600 and UNTRACKED like its siblings. Shared by install
- * (runCodexModule) and upgrade. Callers MUST guard on `!dryRun` and on the codex host
- * being installed. Returns true when a file was written (false when the template is
- * absent). Never logs the resolved values.
- */
-export function writeCodexCloudDoc(cwd, tokens) {
-    const src = path.join(getSharedRoot(), ".codex", "bkit-cloud.md");
-    if (!fs.existsSync(src))
-        return false;
-    const res = resolveCloudEnvVars(cwd);
-    // Function-form replacers: resolved secret values may contain `$`, which a string
-    // replacement would interpret ($&, $1, …).
-    const content = applyTokens(fs.readFileSync(src, "utf-8"), tokens)
-        .replace(/@@CLOUD_TOOLCHAIN@@/g, () => extractCloudToolchainScript())
-        .replace(/@@CODEX_NETWORK@@/g, () => renderCodexNetworkAllowlist(cwd))
-        .replace(/@@CLOUD_COREPACK@@/g, () => renderCorepackLine(cwd))
-        .replace(/@@CLOUD_CONTEXT_FETCH_PROVISION@@/g, () => renderCloudContextFetchProvision(cwd))
-        .replace(/@@CLOUD_ENV_VARS@@/g, () => renderCloudEnvBlock("codex", res, egressFingerprint(resolveWidenedNetworkAllowlist(cwd))))
-        .replace(/@@CLOUD_ENV_NOTES@@/g, () => renderCloudEnvNotes("codex", res))
-        .replace(/@@CLOUD_FINAL_CHECK@@/g, () => renderCloudFinalCheck("codex", cwd));
-    const dst = path.join(cwd, CODEX_CLOUD_RELPATH);
-    fs.mkdirSync(path.dirname(dst), { recursive: true });
-    fs.writeFileSync(dst, content, "utf-8");
-    fs.chmodSync(dst, 0o600);
-    return true;
-}
-/**
- * Generate `.agents/plugins/bkit/bkit-cloud.md` — the Antigravity Remote Agents analogue of
- * `.claude/bkit-cloud.md`: the SAME bkit cloud environment, built by a project **Setup
- * script** that carries the pinned toolchain slice ({@link extractCloudToolchainScript}), the
- * consumer's corepack pnpm and context-fetch provision recipes, and the `pnpm install`.
- * Google documents no network allowlist, so the doc prints no list and no fingerprint.
- *
- * Gitignored + chmod 600 and UNTRACKED like its siblings. Shared by install
- * (runAntigravityModule) and upgrade. Callers MUST guard on `!dryRun` and on the antigravity
- * host being installed. Returns true when a file was written (false when the template is
- * absent). Never logs the resolved values.
- */
-export function writeAntigravityCloudDoc(cwd, tokens) {
-    const src = path.join(getSharedRoot(), ANTIGRAVITY_CLOUD_RELPATH);
-    if (!fs.existsSync(src))
-        return false;
-    const res = resolveCloudEnvVars(cwd);
-    // Function-form replacers: resolved secret values may contain `$`, which a string
-    // replacement would interpret ($&, $1, …).
-    const content = applyTokens(fs.readFileSync(src, "utf-8"), tokens)
-        .replace(/@@CLOUD_TOOLCHAIN@@/g, () => extractCloudToolchainScript())
-        .replace(/@@CLOUD_COREPACK@@/g, () => renderCorepackLine(cwd))
-        .replace(/@@CLOUD_CONTEXT_FETCH_PROVISION@@/g, () => renderCloudContextFetchProvision(cwd))
-        .replace(/@@CLOUD_ENV_VARS@@/g, () => renderCloudEnvBlock("antigravity", res, null))
-        .replace(/@@CLOUD_ENV_NOTES@@/g, () => renderCloudEnvNotes("antigravity", res))
-        .replace(/@@CLOUD_FINAL_CHECK@@/g, () => renderCloudFinalCheck("antigravity", cwd));
-    const dst = path.join(cwd, ANTIGRAVITY_CLOUD_RELPATH);
-    fs.mkdirSync(path.dirname(dst), { recursive: true });
-    fs.writeFileSync(dst, content, "utf-8");
-    fs.chmodSync(dst, 0o600);
-    return true;
+        "A recipe that fails does not stop the install. The install log and `.bkit/.unavailable` name it.\n");
 }
diff --git a/dist/install/modules/antigravity.js b/dist/install/modules/antigravity.js
index 11885f541..1fcde39e6 100644
--- a/dist/install/modules/antigravity.js
+++ b/dist/install/modules/antigravity.js
@@ -7,7 +7,7 @@ import { writeTier2, writeTier2JsonContained, ensureDir } from "../write.js";
 import { stampManagedVersion } from "../version-file.js";
 import { ANTIGRAVITY_AGENTS_DIR, applyAntigravityPrompt, applyAntigravitySkill, rewritePromptFrontmatter, } from "../../render/hosts.js";
 import { getCoreRoot, getSharedRoot, getWorkflowsRoot, getPromptsRoot, } from "../../shared/package-roots.js";
-import { ANTIGRAVITY_CLOUD_RELPATH, writeAntigravityCloudDoc } from "../cloud-env.js";
+import { ANTIGRAVITY_CLOUD_RELPATH, cloudGuideLogNote, writeAntigravityCloudDoc, } from "../cloud-env.js";
 import { DEFAULT_ISSUE_TRACKER } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
@@ -23,7 +23,8 @@ import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite
 //   .agents/plugins/bkit/skills/bkit-<wf>/SKILL.md — workflow entry points (skills)
 //   .agents/plugins/bkit/agents/<name>.md         — subagent prompt definitions
 //   .agents/plugins/bkit/hooks.json + hooks/      — SessionStart + PreToolUse hooks
-//   .agents/plugins/bkit/bkit-cloud.md            — generated cloud setup doc (gitignored)
+//   .agents/plugins/bkit/bkit-cloud.md            — generated cloud setup guide (gitignored)
+//   .agents/plugins/bkit/.env.bkit-cloud          — generated cloud keys (gitignored, 0600)
 //
 // `.agents/` ROOT stays the dedicated Codex install: Codex workflow skills live at
 // `.agents/skills/bkit-<wf>/SKILL.md` and this module never writes there.
@@ -219,13 +220,10 @@ export function runAntigravityModule(ctx) {
                 console.log(`${logPrefix} ${tag}antigravity: ${railDst}`);
         }
     }
-    // Generated copy-paste-ready Remote Agents setup doc. Twin of `.claude/bkit-cloud.md`
-    // (runClaudeModule): UNTRACKED + gitignored, inlines REAL secret values resolved from
-    // `.envrc`, never enters ws.writes / canonicalHashes / `bkit check` drift. Skipped on
-    // dry-run (`bkit check`), which never writes secrets. Upgrade regenerates it via the same
-    // helper (see runUpgrade caller).
+    // Generated Remote Agents setup guide and its keys file: twins of the Claude pair
+    // (runClaudeModule), under the same rules.
     if (!dryRun && writeAntigravityCloudDoc(process.cwd(), ctx.tokens)) {
-        console.log(`${logPrefix} ${tag}antigravity: ${ANTIGRAVITY_CLOUD_RELPATH} (generated — gitignored, holds resolved secrets)`);
+        console.log(`${logPrefix} ${tag}antigravity: ${ANTIGRAVITY_CLOUD_RELPATH} (generated — ${cloudGuideLogNote("antigravity")})`);
     }
     advisories.push({
         id: "antigravity-setup",
diff --git a/dist/install/modules/claude.js b/dist/install/modules/claude.js
index fc3ade9e4..8d69eedc5 100644
--- a/dist/install/modules/claude.js
+++ b/dist/install/modules/claude.js
@@ -9,7 +9,7 @@ import { applyEffortRemap, rewritePromptFrontmatter } from "../../render/hosts.j
 import { getCoreRoot, getSharedRoot, getWorkflowsRoot, getPromptsRoot, } from "../../shared/package-roots.js";
 import { DEFAULT_ISSUE_TRACKER } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
-import { writeClaudeCloudDoc, resolveClaudeDerivedAllows } from "../cloud-env.js";
+import { CLAUDE_CLOUD_RELPATH, cloudGuideLogNote, writeClaudeCloudDoc, resolveClaudeDerivedAllows, } from "../cloud-env.js";
 import { renderClaudeSettingsJson } from "../shell-permissions.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { CONFIG_DEFAULTS } from "../../shared/settings.js";
@@ -242,15 +242,13 @@ export function runClaudeModule(ctx) {
             }
         }
     }
-    // Generated copy-paste-ready Claude-on-web setup doc — `.claude/bkit-cloud.md`.
-    // UNTRACKED + gitignored (see the shared payload's gitignore): writeClaudeCloudDoc
-    // inlines REAL secret values resolved from the consumer's `.envrc` (dotenv
-    // sources minus its unsets minus session-hijack keys, per install/cloud-env.ts), so
-    // it is never committed and does NOT enter ws.writes / canonicalHashes / `bkit check`
-    // drift (values are machine-local). Skipped on dry-run (`bkit check`), which never
-    // writes secrets. Upgrade regenerates it via the same helper (see runUpgrade caller).
+    // Generated Claude-on-web setup guide, `.claude/bkit-cloud.md`, and its keys file
+    // (install/cloud-env.ts). Both UNTRACKED + gitignored by the block the core module wrote
+    // first, and never in ws.writes / canonicalHashes / `bkit check` drift (machine-local).
+    // Skipped on dry-run (`bkit check`), which never writes secrets. Upgrade regenerates both
+    // via the same helper (see runUpgrade caller).
     if (!dryRun && writeClaudeCloudDoc(process.cwd(), tokens)) {
-        console.log(`${logPrefix} ${tag}claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)`);
+        console.log(`${logPrefix} ${tag}claude: ${CLAUDE_CLOUD_RELPATH} (generated — ${cloudGuideLogNote("claude")})`);
     }
 }
 /**
diff --git a/dist/install/modules/cloud.js b/dist/install/modules/cloud.js
index 10be54633..7b00e0977 100644
--- a/dist/install/modules/cloud.js
+++ b/dist/install/modules/cloud.js
@@ -117,7 +117,7 @@ export function runCloudModule(ctx) {
         codex: {
             detect: "Cloud agents (codex) use the unified cloud workflow and openai/codex-action with the installed Codex host.",
             action: routerSetup +
-                "  - Install the Codex host first: `bkit install --codex`. Copy the environment setup from `.codex/bkit-cloud.md` (gitignored).\n" +
+                "  - Install the Codex host first: `bkit install --codex`. Set up the environment from `.codex/bkit-cloud.md`; paste its keys yourself from `.codex/.env.bkit-cloud` (both gitignored).\n" +
                 "  - Add `BKIT_OPENAI_API_KEY` to repo Actions secrets. The router starts the codex job only when codex is the recorded agent and its credential is set.\n" +
                 trackerLines +
                 "\nVendor-native `@Codex` mentions and Codex for Linear are configured separately; bkit documents them and does not install them.",
@@ -146,7 +146,7 @@ export function runCloudModule(ctx) {
             severity: "advisory",
             detect: `Cloud environment setup combines the repo templates and the ${variant} dashboard.`,
             action: environment +
-                ` Copy-paste-ready values resolved from your .envrc are in .${variant}/bkit-cloud.md (gitignored).\n` +
+                ` The steps are in .${variant}/bkit-cloud.md. The values, resolved from your .envrc, are in .${variant}/.env.bkit-cloud; paste them yourself (both gitignored).\n` +
                 trackerLines,
         });
     }
diff --git a/dist/install/modules/codex.js b/dist/install/modules/codex.js
index b2683d305..e02027875 100644
--- a/dist/install/modules/codex.js
+++ b/dist/install/modules/codex.js
@@ -8,7 +8,7 @@ import { getCoreRoot, getSharedRoot, getWorkflowsRoot, getPromptsRoot, } from ".
 import { DEFAULT_ISSUE_TRACKER } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
-import { writeCodexCloudDoc } from "../cloud-env.js";
+import { CODEX_CLOUD_RELPATH, cloudGuideLogNote, writeCodexCloudDoc } from "../cloud-env.js";
 import { writeCodexRulesArtifact } from "../shell-permissions.js";
 import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite } from "./core.js";
 /**
@@ -226,13 +226,10 @@ export function runCodexModule(ctx) {
             console.log(`${logPrefix} ${tag}codex: ${art.path}`);
         }
     }
-    // Generated copy-paste-ready Codex Cloud setup doc — `.codex/bkit-cloud.md`. Twin of
-    // `.claude/bkit-cloud.md` (runClaudeModule): UNTRACKED + gitignored, inlines REAL secret
-    // values resolved from `.envrc`, never enters ws.writes / canonicalHashes / `bkit check`
-    // drift. Skipped on dry-run (`bkit check`), which never writes secrets. Upgrade
-    // regenerates it via the same helper (see runUpgrade caller).
+    // Generated Codex Cloud setup guide, `.codex/bkit-cloud.md`, and its keys file: twins of the
+    // Claude pair (runClaudeModule), under the same rules.
     if (!dryRun && writeCodexCloudDoc(process.cwd(), ctx.tokens)) {
-        console.log(`${logPrefix} ${tag}codex: .codex/bkit-cloud.md (generated — gitignored, holds resolved secrets)`);
+        console.log(`${logPrefix} ${tag}codex: ${CODEX_CLOUD_RELPATH} (generated — ${cloudGuideLogNote("codex")})`);
     }
     advisories.push({
         id: "codex-setup",
diff --git a/dist/install/modules/cursor.js b/dist/install/modules/cursor.js
index 49d887bbf..51cc63e8c 100644
--- a/dist/install/modules/cursor.js
+++ b/dist/install/modules/cursor.js
@@ -8,7 +8,7 @@ import { getCoreRoot, getSharedRoot, getWorkflowsRoot, getPromptsRoot, } from ".
 import { DEFAULT_ISSUE_TRACKER } from "../manifest.js";
 export { CURSOR_HOOK_EVENTS } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
-import { writeCursorCloudDoc, writeCursorCliPermissionsArtifact } from "../cloud-env.js";
+import { CURSOR_CLOUD_RELPATH, cloudGuideLogNote, writeCursorCloudDoc, writeCursorCliPermissionsArtifact, } from "../cloud-env.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite } from "./core.js";
 import { reconcileMcpJson } from "./claude.js";
@@ -193,14 +193,9 @@ export function runCursorModule(ctx) {
             'Alternative: `launchctl setenv BKIT_GH_TOKEN "$BKIT_GH_TOKEN"` (session-scoped; must re-run after reboot) ' +
             "then relaunch from Dock.",
     });
-    // Generated copy-paste-ready Cursor Background Agents setup doc — `.cursor/bkit-cloud.md`.
-    // Twin of `.claude/bkit-cloud.md` (runClaudeModule): UNTRACKED + gitignored, inlines REAL
-    // secret values resolved from `.envrc` — the same tracker-independent set as the Claude
-    // doc. Never enters ws.writes / canonicalHashes / `bkit check` drift — values are
-    // machine-local and expected to differ. Skipped on dry-run (`bkit check`) so a read-only
-    // check never writes secrets. Upgrade regenerates it via the same helper (see runUpgrade
-    // caller).
+    // Generated Cursor Cloud Agents setup guide, `.cursor/bkit-cloud.md`, and its keys file:
+    // twins of the Claude pair (runClaudeModule), under the same rules.
     if (!dryRun && writeCursorCloudDoc(process.cwd(), tokens)) {
-        console.log(`${logPrefix} ${tag}cursor: .cursor/bkit-cloud.md (generated — gitignored, holds resolved secrets)`);
+        console.log(`${logPrefix} ${tag}cursor: ${CURSOR_CLOUD_RELPATH} (generated — ${cloudGuideLogNote("cursor")})`);
     }
 }
diff --git a/dist/install/network-allowlist.js b/dist/install/network-allowlist.js
index 304f186a9..16b35e826 100644
--- a/dist/install/network-allowlist.js
+++ b/dist/install/network-allowlist.js
@@ -5,26 +5,15 @@
 // it exists for every host that reads it and `bkit check` reports it missing or stale.
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { egressFingerprint, resolveNetworkAllowlist, resolveWidenedNetworkAllowlist, } from "./cloud-env.js";
+import { resolveNetworkAllowlist } from "./cloud-env.js";
 import { readBkitVersion } from "./version-file.js";
 /** Consumer-relative path of the install-written curl/wget allowlist. */
 export const NETWORK_ALLOWLIST_RELPATH = path.join(".bkit", "allowlist.json");
 /** Where the cursor module wrote the allowlist up to 5.2.4 (migrated away). */
 export const RETIRED_NETWORK_ALLOWLIST_RELPATH = path.join(".cursor", "allowlist.json");
-/**
- * The allowlist file body: `{ domains, fingerprint, widenedFingerprint }` — `domains` is
- * apex + `*.` wildcard per base, sorted; `fingerprint` is the 8-hex stamp of that list
- * (Claude cloud bootstrap); `widenedFingerprint` is the 8-hex stamp of the exact-hosts
- * plus widened consumer-domains list (Cursor sessionStart hook and Codex Install script).
- */
+/** The allowlist file body: `domains` is apex + `*.` wildcard per base, sorted. */
 export function renderNetworkAllowlist(cwd) {
-    const domains = resolveNetworkAllowlist(cwd);
-    const widened = resolveWidenedNetworkAllowlist(cwd);
-    return (JSON.stringify({
-        domains,
-        fingerprint: egressFingerprint(domains),
-        widenedFingerprint: egressFingerprint(widened),
-    }, null, 2) + "\n");
+    return JSON.stringify({ domains: resolveNetworkAllowlist(cwd) }, null, 2) + "\n";
 }
 /**
  * Write `.bkit/allowlist.json` whole (hand edits do not survive — `allowed-domains` in
diff --git a/docs/areas.md b/docs/areas.md
index 58c2103f7..87609d158 100644
--- a/docs/areas.md
+++ b/docs/areas.md
@@ -199,7 +199,7 @@ File documentation with the Feature it explains, or with its Area when it spans
 | Execution environments, models and integrations | <a id="agent-permissions-and-tool-safety"></a>Agent permissions and tool safety ([Area #1101](https://github.com/cbartens/bkit/issues/1101)) | Control which tools, commands, credentials, files and network destinations an agent may access. Enforce approvals and handle untrusted inputs at those boundaries. | File an overbroad tool grant or a missed command denial here. File checks on the work an agent produces under Workflow reviews, gates and checks. |
 | Durable memory, observability and evaluation | <a id="progress-and-project-memory"></a>Project memory, records and ledgers ([Area #1083](https://github.com/cbartens/bkit/issues/1083)) | Store and retrieve decisions, lessons, failures, deferrals and workflow progress. Maintain the shared ledger format and query commands. | File a lost decision or broken general ledger query here. File missing cost or timing data, stats reports and harvest work under Workflow analysis. |
 | Durable memory, observability and evaluation | <a id="documentation-audits-and-measurements"></a>Workflow analysis, stats and harvest ([Area #754](https://github.com/cbartens/bkit/issues/754)) | Measure workflow performance from collection in `.bkit/stats.jsonl` through `bkit stats`, maintainer harvest and cross-run benchmarks. Use bkit's own audits to investigate how workflows perform. | File a missing cost sample, a harvest counting error or an investigation into repeated workflow failures here. Keep audit run records in Audits and file fixes with the area that needs to change. |
-| Durable memory, observability and evaluation | <a id="independent-review-verification-and-recovery"></a>Workflow reviews, gates and checks ([Area #1082](https://github.com/cbartens/bkit/issues/1082)) | Challenge designs, plans and implementations, verify acceptance evidence, detect regressions and check that remediation resolves findings. | File a behavioural regression that a check should catch here. File retry execution under Workflow engine and comparisons across runs under Workflow analysis. |
+| Durable memory, observability and evaluation | <a id="independent-review-verification-and-recovery"></a>Workflow reviews, gates and checks ([Area #1412](https://github.com/cbartens/bkit/issues/1412)) | Challenge designs, plans and implementations, verify acceptance evidence, detect regressions and check that remediation resolves findings. | File a behavioural regression that a check should catch here. File retry execution under Workflow engine and comparisons across runs under Workflow analysis. |
 
 ## Main journeys
 
diff --git a/docs/capabilities.md b/docs/capabilities.md
index fe5987fb7..de3b45c96 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>3017 symbols · 68 files"]
-    n_bkit_core_engine_install["install<br/>549 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>332 symbols · 15 files<br/>1 open finding"]
@@ -137,8 +137,8 @@ flowchart LR
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
   n_bkit_core_engine_commands -->|688| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|607| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|261| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|215| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|259| n_bkit_core_engine_install
+  n_bkit_core_engine_install -->|211| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|106| n_bkit_core_engine_checks
   n_bkit_core_engine_checks -->|102| n_bkit_core_engine_install
@@ -230,7 +230,7 @@ flowchart LR
     n_bkit_core_engine_commands_install_install[".bkit/core/engine/commands/install/install<br/>12 symbols · 1 files"]
     n_bkit_core_engine_commands_install_uninstall[".bkit/core/engine/commands/install/uninstall<br/>31 symbols · 1 files"]
     n_bkit_core_engine_commands_install_upgrade[".bkit/core/engine/commands/install/upgrade<br/>19 symbols · 1 files"]
-    n_bkit_core_engine_install_cloud_env[".bkit/core/engine/install/cloud-env<br/>71 symbols · 1 files"]
+    n_bkit_core_engine_install_cloud_env[".bkit/core/engine/install/cloud-env<br/>72 symbols · 1 files"]
     n_bkit_core_engine_install_manifest[".bkit/core/engine/install/manifest<br/>35 symbols · 1 files"]
     n_bkit_core_engine_install_modules_index[".bkit/core/engine/install/modules/index<br/>13 symbols · 1 files"]
     n_bkit_core_engine_install_version_file[".bkit/core/engine/install/version-file<br/>19 symbols · 1 files"]
@@ -257,12 +257,12 @@ flowchart LR
       subgraph gn_bkit_core_engine_checks_before[".bkit/core/engine/checks/before"]
         n_bkit_core_engine_checks_before_context_fetch["context-fetch<br/>20 symbols · 1 files"]
         n_bkit_core_engine_checks_before_env["env<br/>8 symbols · 1 files"]
-        n_bkit_core_engine_checks_before_files["files<br/>20 symbols · 1 files"]
+        n_bkit_core_engine_checks_before_files["files<br/>19 symbols · 1 files"]
         n_bkit_core_engine_checks_before_repo["repo<br/>19 symbols · 1 files"]
       end
       n_bkit_core_engine_checks_status_holes["status-holes<br/>57 symbols · 1 files"]
       subgraph gn_bkit_core_engine_checks_tips[".bkit/core/engine/checks/tips"]
-        n_bkit_core_engine_checks_tips_catalogue["catalogue<br/>23 symbols · 1 files"]
+        n_bkit_core_engine_checks_tips_catalogue["catalogue<br/>24 symbols · 1 files"]
         n_bkit_core_engine_checks_tips_detect["detect<br/>61 symbols · 1 files"]
         n_bkit_core_engine_checks_tips_index["index<br/>29 symbols · 1 files"]
       end
@@ -337,7 +337,6 @@ flowchart LR
         n_bkit_core_engine_install_modules_cursor["cursor<br/>3 symbols · 1 files"]
         n_bkit_core_engine_install_modules_opencode["opencode<br/>10 symbols · 1 files"]
       end
-      n_bkit_core_engine_install_network_allowlist["network-allowlist<br/>6 symbols · 1 files"]
       n_bkit_core_engine_install_project_docs["project-docs<br/>68 symbols · 1 files"]
       n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>76 symbols · 1 files"]
       n_bkit_core_engine_install_template_copies["template-copies<br/>18 symbols · 1 files"]
@@ -439,13 +438,12 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_install_upgrade -->|17| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_open_decision -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|17| n_bkit_core_engine_commands_workflow_context
   n_bkit_core_engine_commands_workflow_tests -->|17| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
-  n_bkit_core_engine_checks_before_index -->|16| n_bkit_core_engine_checks_before_files
+  n_bkit_core_engine_commands_install_upgrade -->|16| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_runtime -->|16| n_bkit_core_engine_commands_lib
@@ -467,6 +465,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|15| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_install_modules_core -->|15| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_checks_after_managed -->|14| n_bkit_core_engine_install_managed_block
+  n_bkit_core_engine_checks_before_index -->|14| n_bkit_core_engine_checks_before_files
   n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_workflow_branches -->|14| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_test_identity
@@ -558,6 +557,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_test_proof -->|9| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|9| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_install_modules_antigravity -->|9| n_bkit_core_engine_shared_package_roots
+  n_bkit_core_engine_install_modules_claude -->|9| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_install_modules_claude -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_modules_codex -->|9| n_bkit_core_engine_render_hosts
   n_bkit_core_engine_install_modules_codex -->|9| n_bkit_core_engine_shared_package_roots
@@ -579,6 +579,7 @@ flowchart LR
   n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_render_hosts
   n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_codex -->|8| n_bkit_core_engine_install_write
+  n_bkit_core_engine_install_modules_cursor -->|8| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_install_template_copies -->|8| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_install_template_copies -->|8| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_cli -->|7| n_bkit_core_engine_install_manifest
@@ -626,11 +627,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
   n_bkit_core_engine_commands_workflow_worktrees -->|7| n_bkit_core_engine_ledgers_telemetry
-  n_bkit_core_engine_install_cloud_env -->|7| n_bkit_core_engine_shared_package_roots
-  n_bkit_core_engine_install_cloud_env -->|7| n_bkit_core_engine_install_placeholders
   n_bkit_core_engine_install_modules_cursor -->|7| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_opencode -->|7| n_bkit_core_engine_render_hosts
-  n_bkit_core_engine_install_network_allowlist -->|7| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_ledgers_migrate -->|7| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_completeness -->|7| n_bkit_core_engine_checks_status_holes
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_step_table
@@ -673,7 +671,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_steps
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_ci_ci
-  n_bkit_core_engine_install_modules_claude -->|6| n_bkit_core_engine_install_cloud_env
+  n_bkit_core_engine_install_modules_antigravity -->|6| n_bkit_core_engine_install_cloud_env
+  n_bkit_core_engine_install_modules_codex -->|6| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_install_modules_opencode -->|6| n_bkit_core_engine_shared_json
   n_bkit_core_engine_tools_instructions_sources -->|6| n_bkit_core_engine_install_shell_permissions
   n_bkit_core_engine_checks_tips_catalogue -->|6| n_bkit_core_engine_checks_before_env
@@ -789,7 +788,6 @@ flowchart LR
   style n_bkit_core_engine_install_modules_core stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_install_modules_cursor stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_install_modules_opencode stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
-  style n_bkit_core_engine_install_network_allowlist stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_install_project_docs stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_install_shell_permissions stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_install_template_copies stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
@@ -1023,8 +1021,8 @@ flowchart LR
   linkStyle 212 stroke:#59636eb3,stroke-width:3px
   linkStyle 213 stroke:#59636eb3,stroke-width:3px
   linkStyle 214 stroke:#59636eb3,stroke-width:3px
-  linkStyle 215 stroke:#59636e80,stroke-width:2px
-  linkStyle 216 stroke:#59636e80,stroke-width:2px
+  linkStyle 215 stroke:#59636eb3,stroke-width:3px
+  linkStyle 216 stroke:#59636eb3,stroke-width:3px
   linkStyle 217 stroke:#59636e80,stroke-width:2px
   linkStyle 218 stroke:#59636e80,stroke-width:2px
   linkStyle 219 stroke:#59636e80,stroke-width:2px
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index eaf69627f..76acf2285 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -1249,3 +1249,17 @@
 {"schema":3,"ts":1798584159508,"firstTs":1798584159508,"updates":1,"kind":"decision","key":"1147-cloud-branches-push-with-short-checks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1383","https://github.com/cbartens/bkit/issues/1293"],"summary":"In managed run #1147, every cloud build branch may push with `bkit:gate:min` through four lines in `.husky/pre-push`.","description":"The lines name only that one branch and are removed before landing. The full tests run on the owner's computer before the code reaches `dev`. It covers this run only.","rationale":"answered by owner (2026-12-29, chat): Q7 A, Q9 A and Q18 A.","alternatives":"Push with the full checks, which cannot pass on Claude's cloud machine yet; or ask for each branch.","status":"ACTIVE","decided":{"by":"owner"}}
 {"schema":3,"ts":1798584159509,"firstTs":1798584159509,"updates":1,"kind":"decision","key":"1320-node-floor-plan-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1320#issuecomment-8187181569","https://github.com/cbartens/bkit/issues/1320"],"summary":"The owner accepted the plan of #1320 with three corrections and six protected edits, `.nvmrc` at 24.24.0 and Node >=24.22.0 as the minimum.","description":"Both Cursor `environment.json` files put the pinned Node first on PATH before the install command, with one test. The two cloud Dockerfiles change only in a comment.","rationale":"answered by owner (2026-12-29, chat): Q8 A, Q13 A and Q14 A.","alternatives":"Keep the old minimum; or raise the minimum to 24.24.0 as well.","status":"ACTIVE","decided":{"by":"owner"}}
 {"schema":3,"ts":1798584159510,"firstTs":1798584159510,"updates":1,"kind":"decision","key":"1367-repeat-install-without-ci-after-removing-own-node-modules","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1367#issuecomment-8189791859","https://github.com/cbartens/bkit/issues/1367"],"summary":"When pnpm asks to rebuild `node_modules` in a new worktree, bkit removes only that worktree's own real `node_modules` folders and repeats the install without `CI=true`.","description":"It replaces the first approved approach. `CI=true` let pnpm delete files outside the worktree in 4 of 5 risky cases tested with pnpm 10.34.9; the new approach kept them in all 5.","rationale":"answered by owner (2026-12-29, chat): Q1 A, replaced by Q10 A.","alternatives":"Repeat with `CI=true` behind a check of the folders pnpm would delete, which missed folders that pnpm picks by its own rules.","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1798588141431,"firstTs":1798588141431,"updates":1,"kind":"decision","key":"1365-cloud-network-open-on-every-host","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1365","https://github.com/cbartens/bkit/issues/1397",".bkit/core/.bkit/cloud.md",".bkit/shared/.claude/bkit-cloud.md",".bkit/shared/.codex/bkit-cloud.md",".bkit/shared/.cursor/bkit-cloud.md","803-cloud-allowlist-fingerprint"],"summary":"Every cloud host's network is open (Claude Full, Codex unrestricted, Cursor Allow all sites); bkit's allowlist only decides which curl / wget domains the guard refuses once.","description":"The guard refuses a domain off `.bkit/allowlist.json` once and runs the identical retry; a listed domain is never refused; the rule is the same locally and in the cloud. The pasted domain lists, `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` and the `fingerprint` / `widenedFingerprint` fields are gone. A host that does not run bkit's hooks (Codex Cloud, Antigravity) stays open too: the missing hook is what gets fixed, in #1397.","rationale":"answered by owner (2026-12-30, chat): \"open on all hosts\", \"we trust our agents\", \"we keep allow list, we refuse once if not on list then let through, same for local and cloud\", \"if host does not support hook/gate that is not reason to limit, that is reason to fix hook/gate\".","alternatives":["Keep Limited networks with a pasted domain list and a staleness fingerprint","Open only the hosts where bkit's guard runs, and keep Codex limited"],"status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1798588141436,"firstTs":1794353407351,"updates":2,"kind":"decision","key":"803-cloud-allowlist-fingerprint","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["803","docs/plans/202611/803-close-codex-opencode-plan.md",".bkit/core/engine/install/cloud-env.ts",".bkit/core/engine/install/network-allowlist.ts",".bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh","381-cloud-allowlist-staleness-detector","1365-cloud-network-open-on-every-host"],"summary":"SUPERSEDED — cloud networks are open and no list is pasted, so nothing compares a fingerprint (1365-cloud-network-open-on-every-host).","description":"egressFingerprint takes an optional entry list; renderNetworkAllowlist writes { domains, fingerprint }; the Claude paste note prints the same stamp and the step to set BKIT_CLOUD_ALLOWLIST_FINGERPRINT. The bootstrap warns and continues when either value is missing or they differ, and reports a match as an operator assertion with the deployed allowlist unverified. Cursor and Codex paste notes keep the derived-set stamp and say the dashboard list is unverified.","rationale":"The dashboard holds the full list, so a derived-only stamp misses a consumer allowed-domains edit; .bkit/allowlist.json is committed, so a cloud clone has the expected value without the gitignored paste doc.","alternatives":["Keep the derived-set stamp only","Read the deployed allowlist back from the dashboard (a declared non-goal)"],"status":"SUPERSEDED","decided":{"by":"owner"}}
+{"schema":3,"ts":1798588141437,"firstTs":1794890826249,"updates":2,"kind":"decision","key":"803-cursor-codex-allowlist-check-follows-claude","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["803","803-cursor-codex-cloud-fingerprint-compare",".bkit/core/engine/install/cloud-env.ts","1365-cloud-network-open-on-every-host"],"summary":"SUPERSEDED — cloud networks are open and no list is pasted, so nothing compares a fingerprint (1365-cloud-network-open-on-every-host).","rationale":"answered by owner: keep the deferral open until issue 803 ships. A check added for one host gets the nearest equivalent on the others.","alternatives":["Docs only for Cursor and Codex, and close the deferral"],"status":"SUPERSEDED","decided":{"by":"owner"}}
+{"schema":3,"ts":1798588356913,"firstTs":1792376882189,"updates":2,"kind":"decision","key":"619-node-floor-24","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["619","1320","https://github.com/cbartens/bkit/issues/1320#issuecomment-8187181569","package.json",".nvmrc"],"status":"SUPERSEDED","summary":"Superseded by `1320-node-floor-plan-approved`: `engines.node` is `>=24.22.0`, and `.nvmrc` pins 24.24.0","description":"Node 24 stays the only supported major. The minimum moved from `>=24` to `>=24.22.0`, and `engineStrict` makes pnpm refuse an older Node in bkit's own checkout.","rationale":"Vitest workers crash with SIGSEGV on Node 24 releases below 24.22.0.","decided":{"by":"owner"}}
+{"schema":3,"ts":1798589441276,"firstTs":1798589441276,"updates":1,"kind":"decision","key":"1399-narrow-claude-force-push-patterns","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8204299156","https://github.com/cbartens/bkit/issues/1399","claude-deny-git-push-plus-matches-later-text","1006-settings-rows-generated-from-hook-tables"],"summary":"The owner approved narrowing the `+` and `-f` force-push deny patterns that bkit generates for Claude's settings, exactly as listed in the proposal on #1399.","description":"In `claudePatternsForDenyRule`, `git push * +*` becomes `git push* origin +*`, `git -* push* +*` becomes `git -* push* origin +*`, `git push * -f*` becomes `git push * -f` and `git push* origin -f *`, and `git -* push* -f*` becomes `git -* push -f*`, `git -* push* -f` and `git -* push* origin -f *`. The four old rows are listed as retired. OpenCode and Cursor keep their patterns. The change goes into the second round of #1399, after the running build has landed.","rationale":"answered by owner (2026-12-30, chat): \"Approve both\", to the question \"Do you approve narrowing both patterns as proposed?\". The old patterns also refused ordinary pushes, because Claude Code matches the whole command text when the command holds a redirect or `rm`.","alternatives":"Remove the `+` rows, which leaves only the guard hook to stop those pushes; or keep the patterns and run each push alone in its command.","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1798590991099,"firstTs":1798590991099,"updates":1,"kind":"decision","key":"1365-cloud-keys-in-their-own-file-agent-does-the-rest","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".bkit/core/engine/install/cloud-env.ts",".bkit/core/engine/checks/after/auth.ts",".bkit/core/engine/checks/tips/catalogue.ts",".bkit/core/.bkit/cloud.md","docs/security.md"],"status":"ACTIVE","summary":"Each cloud host's keys are in their own gitignored file, `.env.bkit-cloud`, beside a `bkit-cloud.md` that holds no key, so an agent with browser control can do the setup while the person signs in and pastes the keys.","description":"Install and upgrade write both files for Claude, Codex, Cursor and Antigravity; uninstalling a host removes both. The keys file is 0600 and is written only where git ignores it. Each guide opens with who does which step and one message to paste to the agent. The advisory `cloud-secrets-three-locations` and the tip `cloud` offer the agent route.","rationale":"answered by owner (2026-12-30, chat): \"Make all four\", to the four proposed changes. An agent that opened the old guide put live keys into its output before it could act on the warning at the top. The `.env.*` name makes bkit's guards refuse an agent's first read.","alternatives":"Suggest the agent route and keep the keys in the guide: rejected, because it sends more agents into a file full of live keys. Let the agent paste the keys: rejected, because the values would reach its transcript.","decided":{"by":"owner"}}
+{"schema":3,"ts":1798591349200,"firstTs":1798591349200,"updates":1,"kind":"decision","key":"1272-evidence-summaries-plan-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1272#issuecomment-8189821937","https://github.com/cbartens/bkit/issues/1272#issuecomment-8202342566"],"summary":"The owner accepted the plan of #1272, with a new scan in `agent-wording.test.ts` and a live check of the diagnosis agent alone.","description":"The scan refuses the old wording in agent prompts. The word limit in `scripts/gate/bkit-text-ceiling.json` may only go down. The live check starts the agent once for each of two failures, in one throwaway folder without a GitHub token.","rationale":"answered by owner (2026-12-29, chat): Q11 A and Q22 A.","alternatives":"Approve the plan without the scan; or run two whole workflows as the live check, which stop at their first command in a project without a remote.","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1798591349201,"firstTs":1798591349201,"updates":1,"kind":"decision","key":"1374-failed-run-handover-plan-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1374#issuecomment-8190052728"],"summary":"The owner accepted the plan of #1374: the newest handover of a failed run goes word for word into the next run's input file.","description":"The protected part is one sentence in each of the five workflow files. The manager approves the word-limit raise that these sentences cause.","rationale":"answered by owner (2026-12-29, chat): Q12 A.","alternatives":"Hold the issue.","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1798591349202,"firstTs":1798591349202,"updates":1,"kind":"decision","key":"1395-git-output-limit-plan-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1395#issuecomment-8190299764","https://github.com/cbartens/bkit/issues/1395#issuecomment-8190516142"],"summary":"The owner accepted the plan of #1395: six Git calls get a large output limit, and a cut-off list of files fails the check.","description":"Any failed Git call in `trackedFiles` and `hasDeletedCeilingPath` of `scripts/gate/bkit-gate-changed.mjs` ends the gate with an error. `diffPaths` in `comply.ts` still logs an error and goes on, because that check only reports.","rationale":"answered by owner (2026-12-29, chat): Q16 A.","alternatives":"Hold the issue.","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1798591349203,"firstTs":1798591349203,"updates":1,"kind":"decision","key":"1383-plans-prune-plan-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870"],"summary":"The owner accepted the plan of #1383 with its protected edits: `export` on `fidShipped` and the new `prune` verb in `plans.ts`.","description":"The first real prune runs only after the owner has seen the list of files it would delete. A higher word limit goes back to the owner with the exact number.","rationale":"answered by owner (2026-12-29, chat): Q17 A.","alternatives":"Hold the issue.","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1798591349204,"firstTs":1798591349204,"updates":1,"kind":"decision","key":"1399-cloud-test-machine-plan-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8201310371"],"summary":"The owner accepted the plan of #1399 with its listed protected edits and two additions.","description":"The additions are the new script's test in `bkit:test:awake`, and the hash of the 6.2.0 wrapper in the list in `core.ts`. No test is skipped, no check is loosened and no time limit is raised.","rationale":"answered by owner (2026-12-29, chat): Q20 A.","alternatives":"Accept the plan without the additions; or stop the build and keep the short checks for every push from Claude's cloud.","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1798591349205,"firstTs":1798591349205,"updates":1,"kind":"decision","key":"1015-two-success-criteria-corrected","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8202171899"],"summary":"The owner corrected two signed success criteria of #1015, because the build workflow had changed since.","description":"`tasks tick` is no longer expected in Step 8, and Step 10 has no repair round. The approval of `status-holes.ts` also covers the fix for a command without a name. The check still only warns.","rationale":"answered by owner (2026-12-29, chat): Q21 A.","alternatives":"Stop the build and keep the false alarms.","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1798591349206,"firstTs":1798591349206,"updates":1,"kind":"decision","key":"1334-owner-wait-count-plan-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1334#issuecomment-8202739062"],"summary":"The owner accepted both tasks of #1334: a wait for the owner ends at the first saved answer of the owner or the manager.","description":"Before the manager asks something that holds up a worker, it writes an `owner-pause` row into that worker's log. The five `manage` files get this one instruction. Numbers saved earlier in `.bkit/stats.jsonl` stay as they are.","rationale":"answered by owner (2026-12-29, chat): Q23 A.","alternatives":"Accept only the count; or build neither.","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1798591349207,"firstTs":1798591349207,"updates":1,"kind":"decision","key":"1376-manager-answers-plan-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1376#issuecomment-8203014713","https://github.com/cbartens/bkit/issues/1376#issuecomment-8203820620"],"summary":"The owner accepted the nine tasks of #1376, and the rewrite of the assertions that state the old rule in five test files.","description":"The plan also covers the authority row `prompt:sensitive-file-fix-now` and three fields in `docs/data-schema.md`. The guard's must-be-blocked tests and the tests that keep CI workflows, secrets and environment files with the owner stay as they are. The exact word counts go to the owner.","rationale":"answered by owner (2026-12-29, chat): Q24 A and Q26 A.","alternatives":"Show the owner the rewritten assertions before the build goes on; or do not build it in this run.","status":"ACTIVE","decided":{"by":"owner"}}
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 0277607cb..5e45b62ec 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1047,7 +1047,20 @@
 {"schema":3,"ts":1798530205034,"firstTs":1798435452755,"updates":2,"kind":"deferral","key":"1155-ask-owner-change-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-1410-9e6566a5","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-close-workflow","subagent":"bkit-ship-deferred-sweep","modelSource":"unavailable"},"references":["1155-ask-owner-change"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines instead of failing closed","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/open-decision.ts:1410: `approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines instead of failing closed. Done when: `approvedPlanReviewSensitiveChanges` fails closed (returning `null`) whenever the `status.jsonl` beside the decision file contains any malformed line rather than dropping corrupt lines via `sanitizeStatusText`, so a truncated revocation or rejection row cannot leave a stale owner `Accept` authorizing sensitive-file edits. Closed as done: task 13 of `1155-ask-owner-change` made it return `null` on any malformed line, covered by the test `approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line`.","source":".bkit/core/engine/commands/workflow/open-decision.ts:1410","status":"CLOSED"}
 {"schema":3,"ts":1798532364990,"firstTs":1787725177641,"updates":4,"kind":"deferral","key":"conditional-lens-vocabulary-alignment-across-workflow-and-audit","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manual"},"references":["442","402","405","#817"],"type":"feature","category":"agentic","severity":"MEDIUM","reason":"needs-decision","summary":"One vocabulary for conditional-lens outcomes across workflows and audit","description":"The workflow side was to record skipped conditional lenses as step-skipped rows and the audit side its coverage in its own words, so the two sets needed one vocabulary. No engine code, workflow, prompt or bkit doc writes step-skipped rows, so only the audit words exist.","remediation":"Nothing to align. The owner closed issue #817 on 2026-12-29.","source":"plan review merge - tightness lens scope-expansion candidate","status":"CLOSED"}
 {"schema":3,"ts":1798533510242,"firstTs":1797301794011,"updates":4,"kind":"deferral","key":"1188-guardrails-hard-deny-owner-answer-in-managed-run","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["#1188","#1153","#260",".bkit/core/hooks/guardrails-tiers.js","1143-decisions-apply-by-owner-hard-deny-only-in-managed-run","docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md § Out of Scope","docs/plans/202612/1153-may-answer-each-plan.md § Out of Scope","#1073 — `/bkit-manage` with PR landing","https://github.com/cbartens/bkit/issues/1073","1358-owner-answer-allow-prompt-removal-files-approved"],"type":"issue","category":"security","severity":"LOW","reason":"scope-declared","summary":"Hard-denying bkit status row --type=owner-answer --field=by=owner in managed-run guardrails hooks is out of #1153 zero-runtime-code policy scope and belongs in #260 WS-7.","description":"A managed run's guard refuses no recorded owner answer. bkit records the owner's answers from the manager chat with no prompt and no refusal, so a hard deny would undo that.","remediation":"Nothing to build. The owner closed this on 2026-12-29 (chat: \"approve both\", to \"5 yes\" on #1073).","status":"CLOSED"}
+{"schema":3,"ts":1798555019894,"firstTs":1798555019894,"updates":1,"kind":"deferral","key":"1320-set-node-floor-challenge-low-bkit-core-engine-commands-workflow-tests-ts-3181-e961bdf4","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1320-set-node-floor"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`bkit tests run` on an older Node records pnpm's refusal as a failing gate, so a run would try to fix code when only the Node version is wrong","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/tests.ts:3181: `bkit tests run` on an older Node records pnpm's refusal as a failing gate, so a run would try to fix code when only the Node version is wrong. Done when: a gate whose log opens with pnpm's `ERR_PNPM_UNSUPPORTED_ENGINE` and that wrote no JUnit report returns exit 4 with a null verdict and a line naming the required Node version, and a gate that ran and failed still returns FAIL.","source":".bkit/core/engine/commands/workflow/tests.ts:3181","status":"OPEN"}
+{"schema":3,"ts":1798555019897,"firstTs":1798555019897,"updates":1,"kind":"deferral","key":"1320-set-node-floor-challenge-low-pnpm-workspace-yaml-1-947044b3","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1320-set-node-floor"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`pnpm exec vitest run <file>` still starts on Node 24.16.0, so a test run typed by hand can hit the same random SIGSEGV with no warning","description":"LOW build challenge finding at pnpm-workspace.yaml:1: `pnpm exec vitest run <file>` still starts on Node 24.16.0, so a test run typed by hand can hit the same random SIGSEGV with no warning. Done when: a Vitest run started without a package script on a Node below `engines.node` stops before any test and names the required version.","source":"pnpm-workspace.yaml:1","status":"OPEN"}
+{"schema":3,"ts":1798555019898,"firstTs":1798555019898,"updates":1,"kind":"deferral","key":"1320-set-node-floor-challenge-low-nvmrc-1-77b2ed91","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1320-set-node-floor"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Renovate will offer every new Node 24 release for `.nvmrc`, and each of those pull requests fails the new floor test","description":"LOW build challenge finding at .nvmrc:1: Renovate will offer every new Node 24 release for `.nvmrc`, and each of those pull requests fails the new floor test. Done when: Renovate offers no update for `.nvmrc`, so the file moves only when the floor in `package.json` moves, and `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` lists the added rule as specific to this repo.","source":".nvmrc:1","status":"OPEN"}
+{"schema":3,"ts":1798555019899,"firstTs":1798555019899,"updates":1,"kind":"deferral","key":"1320-set-node-floor-challenge-low-docs-knowledge-jsonl-186-9538a93e","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1320-set-node-floor"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"On a root machine an agent that puts the newly recommended `setpriv` prefix in front of a git command gets a forbidden push past the shell guard, because the guard does not know that wrapper","description":"LOW build challenge finding at docs/knowledge.jsonl:186: On a root machine an agent that puts the newly recommended `setpriv` prefix in front of a git command gets a forbidden push past the shell guard, because the guard does not know that wrapper. Done when: the guard reads the command behind `setpriv` as it does behind `nohup` and `env`, with the owner's approval of the protected hook edit, and the knowledge row no longer relies on a warning","source":"docs/knowledge.jsonl:186","status":"OPEN"}
+{"schema":3,"ts":1798555019900,"firstTs":1798555019900,"updates":1,"kind":"deferral","key":"1320-set-node-floor-challenge-out-of-goal-nvmrc-1-a154007e","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1320-set-node-floor"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"An attacker who can use a Node flaw fixed since 24.22.0 reaches the CI and cloud agent jobs, because `.nvmrc` moves them from the newest cached 24.x to exactly 24.22.0, which misses three security releases","description":"Out-of-goal MEDIUM build challenge finding at .nvmrc:1: An attacker who can use a Node flaw fixed since 24.22.0 reaches the CI and cloud agent jobs, because `.nvmrc` moves them from the newest cached 24.x to exactly 24.22.0, which misses three security releases. Done when: the owner has decided whether `.nvmrc` moves to a patched release or stays at 24.22.0 with the risk accepted. No agent can settle this, because the value 24.22.0 is a success criterion of the plan and an owner-approved sensitive-file edit (`Q8 A`, `build-decision-1-1.md`), and neither names the later security releases. If it moves: `.nvmrc` pins 24.24.0 or newer, `engines.node` stays `>=24.22.0`, and the planned floor test accepts any `.nvmrc` at or above the floor. Tests: `.bkit/core/engine/audits/repo/package-json.test.ts` `the pinned development Node is not older than the 24.24.0 security release` fails on `.nvmrc` naming 24.22.0","remediation":"the owner has decided whether `.nvmrc` moves to a patched release or stays at 24.22.0 with the risk accepted. No agent can settle this, because the value 24.22.0 is a success criterion of the plan and an owner-approved sensitive-file edit (`Q8 A`, `build-decision-1-1.md`), and neither names the later security releases. If it moves: `.nvmrc` pins 24.24.0 or newer, `engines.node` stays `>=24.22.0`, and the planned floor test accepts any `.nvmrc` at or above the floor","source":".nvmrc:1","status":"OPEN"}
+{"schema":3,"ts":1798580629456,"firstTs":1798555019900,"updates":2,"kind":"deferral","key":"1320-set-node-floor-challenge-out-of-goal-nvmrc-1-a154007e","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1320-set-node-floor"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"An attacker who can use a Node flaw fixed since 24.22.0 reaches the CI and cloud agent jobs, because `.nvmrc` moves them from the newest cached 24.x to exactly 24.22.0, which misses three security releases","description":"Out-of-goal MEDIUM build challenge finding at .nvmrc:1: An attacker who can use a Node flaw fixed since 24.22.0 reaches the CI and cloud agent jobs, because `.nvmrc` moves them from the newest cached 24.x to exactly 24.22.0, which misses three security releases. Done when: the owner has decided whether `.nvmrc` moves to a patched release or stays at 24.22.0 with the risk accepted. No agent can settle this, because the value 24.22.0 is a success criterion of the plan and an owner-approved sensitive-file edit (`Q8 A`, `build-decision-1-1.md`), and neither names the later security releases. If it moves: `.nvmrc` pins 24.24.0 or newer, `engines.node` stays `>=24.22.0`, and the planned floor test accepts any `.nvmrc` at or above the floor. Tests: `.bkit/core/engine/audits/repo/package-json.test.ts` `the pinned development Node is not older than the 24.24.0 security release` fails on `.nvmrc` naming 24.22.0 Closed 2026-12-29: `.nvmrc` moved to 24.24.0 by the owner's decision, `engines.node` stays `>=24.22.0`.","remediation":"the owner has decided whether `.nvmrc` moves to a patched release or stays at 24.22.0 with the risk accepted. No agent can settle this, because the value 24.22.0 is a success criterion of the plan and an owner-approved sensitive-file edit (`Q8 A`, `build-decision-1-1.md`), and neither names the later security releases. If it moves: `.nvmrc` pins 24.24.0 or newer, `engines.node` stays `>=24.22.0`, and the planned floor test accepts any `.nvmrc` at or above the floor","source":".nvmrc:1","status":"CLOSED"}
+{"schema":3,"ts":1798580629459,"firstTs":1798555019898,"updates":2,"kind":"deferral","key":"1320-set-node-floor-challenge-low-nvmrc-1-77b2ed91","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1320-set-node-floor"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Renovate will offer every new Node 24 release for `.nvmrc`, and each of those pull requests fails the new floor test","description":"LOW build challenge finding at .nvmrc:1: Renovate will offer every new Node 24 release for `.nvmrc`, and each of those pull requests fails the new floor test. Done when: Renovate offers no update for `.nvmrc`, so the file moves only when the floor in `package.json` moves, and `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` lists the added rule as specific to this repo. Closed 2026-12-29: a newer `.nvmrc` no longer fails the floor test, which accepts any version at or above the `engines.node` minimum.","source":".nvmrc:1","status":"CLOSED"}
+{"schema":3,"ts":1798581411080,"firstTs":1798581411080,"updates":1,"kind":"deferral","key":"1320-set-node-floor-challenge-low-cursor-environment-json-5-88081f38","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1320-set-node-floor"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An attacker on the network path who can use a Node TLS flaw fixed since 24.22.2 gets a client without those fixes in Cursor's `install` step, because the new `PATH` prefix swaps Cursor's patched Node 22.24.0 for the image's pinned 24.22.2","description":"LOW build challenge finding at .cursor/environment.json:5: An attacker on the network path who can use a Node TLS flaw fixed since 24.22.2 gets a client without those fixes in Cursor's `install` step, because the new `PATH` prefix swaps Cursor's patched Node 22.24.0 for the image's pinned 24.22.2. Done when: the owner has decided whether the cloud pins move to 24.24.0 or newer, or stay at 24.22.2 until the next Renovate update of the pinned tools. No agent can settle this, because `Q8 A` allows only a comment change in the three protected files that hold the pins, and `Q14 A` names only `.nvmrc`. If they move: `NODE_VERSION` and `NODE_SHA256` change together in `.bkit/shared/.claude/bkit-cloud.md`, `.bkit/templates/.cursor/Dockerfile` and `.cursor/Dockerfile`","source":".cursor/environment.json:5","status":"OPEN"}
 {"schema":3,"ts":1798554065815,"firstTs":1798554065815,"updates":1,"kind":"deferral","key":"1318-protect-github-token-challenge-low-bkit-core-engine-checks-after-github-ts-104-049e5e6c","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1318-protect-github-token"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A user who registers the GitHub token for one project through the new Antigravity advice also hands it to every other Antigravity workspace, so instructions planted in an untrusted repository can act with that token, and the advice does not say so","description":"LOW build challenge finding at .bkit/core/engine/checks/after/github.ts:104: A user who registers the GitHub token for one project through the new Antigravity advice also hands it to every other Antigravity workspace, so instructions planted in an untrusted repository can act with that token, and the advice does not say so. Done when: the Antigravity clause of the `tracker-setup-github` action says that the stored token serves every Antigravity workspace, untrusted repositories included; the wording before the Antigravity clause is unchanged, and `dist/checks/after/github.js` carries the same text. The wording goes beyond the text the owner approved for this protected file, so the edit needs its own approval.","source":".bkit/core/engine/checks/after/github.ts:104","status":"OPEN"}
 {"schema":3,"ts":1798554065818,"firstTs":1798554065818,"updates":1,"kind":"deferral","key":"1318-protect-github-token-challenge-out-of-goal-bkit-core-engine-checks-tips-catalogue-ts-398-ef813f6b","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1318-protect-github-token"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"An agent that follows the `gh-mcp` setup tip, printed in the same `bkit check` output as the fixed advice, still runs a bare `agy mcp add` with the GitHub token, so the token stays in a plain-text file with default permissions and an unset variable writes an empty `Bearer` header","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/checks/tips/catalogue.ts:398: An agent that follows the `gh-mcp` setup tip, printed in the same `bkit check` output as the fixed advice, still runs a bare `agy mcp add` with the GitHub token, so the token stays in a plain-text file with default permissions and an unset variable writes an empty `Bearer` header. Done when: the Antigravity route in the tip's `ask` and `steps` either gives the same steps as `tracker-setup-github` (Marketplace plugin sign-in first; else `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, with the plain-text note) or names the `tracker-setup-github` advisory as the place to take them from, and no longer offers a bare `agy mcp add`; `dist/checks/tips/catalogue.js` carries the same text. The file is outside the one protected edit the owner approved for this plan, so the edit needs its own approval.. Tests: `.bkit/core/engine/checks/tips/catalogue.test.ts` `SETUP_TIPS — catalogue > gh-mcp tip gives the Antigravity token-safety steps or names the advisory that does` fails on the tip's `ask` and `steps` holding neither `${BKIT_GH_TOKEN:?}` with `chmod 600` nor `tracker-setup-github`","remediation":"the Antigravity route in the tip's `ask` and `steps` either gives the same steps as `tracker-setup-github` (Marketplace plugin sign-in first; else `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, with the plain-text note) or names the `tracker-setup-github` advisory as the place to take them from, and no longer offers a bare `agy mcp add`; `dist/checks/tips/catalogue.js` carries the same text. The file is outside the one protected edit the owner approved for this plan, so the edit needs its own approval.","source":".bkit/core/engine/checks/tips/catalogue.ts:398","status":"OPEN"}
 {"schema":3,"ts":1798583954724,"firstTs":1797733098235,"updates":3,"kind":"deferral","key":"1041-host-neutral-install-challenge-out-of-goal-bkit-core-engine-checks-after-github-ts-104-d527f2be","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"ship","step":"ship-deferred-sweep"},"references":["1041-host-neutral-install","#1318 — Protect the GitHub token in the Antigravity setup advice","https://github.com/cbartens/bkit/issues/1318"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"unjustified","summary":"An agent following the new `tracker-setup-github` action on an Antigravity-only install runs `agy mcp add` with the GitHub PAT and stops there: the token lands in plaintext in `~/.gemini/config/mcp_config.json` with no `chmod 600`, and an unset variable writes an empty `Bearer` header","remediation":"the `tracker-setup-github` action's Antigravity clause puts the token-safety steps from `.bkit/core/.bkit/providers.md:637-645` inline: prefer Marketplace plugin sign-in where offered; otherwise `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, noting that the token is stored in plaintext.","source":".bkit/core/engine/checks/after/github.ts:104","status":"TRIAGED","description":"Adjudicated unjustified by bkit ledgers triage for 1318-protect-github-token: every deferral test holds (bounded-remediation, in-scope-surface, no-external-blocker, own-declaration)."}
 {"schema":3,"ts":1798584006964,"firstTs":1797733098235,"updates":4,"kind":"deferral","key":"1041-host-neutral-install-challenge-out-of-goal-bkit-core-engine-checks-after-github-ts-104-d527f2be","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow","subagent":"bkit-ship-deferred-sweep","modelSource":"unavailable"},"references":["1041-host-neutral-install","#1318 — Protect the GitHub token in the Antigravity setup advice","https://github.com/cbartens/bkit/issues/1318","1318-protect-github-token","fe9d1a9fa","docs/plans/202612/1318-protect-github-token-plan.md"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"unjustified","summary":"An agent following the new `tracker-setup-github` action on an Antigravity-only install runs `agy mcp add` with the GitHub PAT and stops there: the token lands in plaintext in `~/.gemini/config/mcp_config.json` with no `chmod 600`, and an unset variable writes an empty `Bearer` header","description":"Out-of-goal MEDIUM build challenge finding of 1041-host-neutral-install at .bkit/core/engine/checks/after/github.ts:104. Fixed in #1318: the Antigravity clause of the `tracker-setup-github` action names the Marketplace plugin account sign-in first, else `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, and says that the file holds the token in plain text; `dist/checks/after/github.js` carries the same text. Test: `.bkit/core/engine/checks/after/github.test.ts` `buildTrackerSetupAdvisory > tracker-setup-github action gives the Antigravity token-safety steps inline` passes. The reason `unjustified` comes from `bkit ledgers triage` for 1318-protect-github-token, where every deferral test holds (bounded-remediation, in-scope-surface, no-external-blocker, own-declaration). The command exempts an `out-of-goal` challenge row only when its key starts with the feature or issue being triaged, so it tested this row, which the challenge of 1041-host-neutral-install wrote with the reason `out-of-goal`.","remediation":"the `tracker-setup-github` action's Antigravity clause puts the token-safety steps from `.bkit/core/.bkit/providers.md` § MCP config asymmetry — GitHub tracker inline: prefer Marketplace plugin sign-in where offered; otherwise `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, noting that the token is stored in plaintext.","source":".bkit/core/engine/checks/after/github.ts:104","status":"CLOSED"}
+{"schema":3,"ts":1798586740631,"firstTs":1796596706435,"updates":2,"kind":"deferral","key":"1178-plans-carry-issue-challenge-low-bkit-core-engine-commands-workflow-plan-blocks-ts-138","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:friction-triage"},"references":["1178-plans-carry-issue","#1414"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An issue `Out of Scope` item holding a `|`, even GFM-escaped as `\\|`, copied word for word into the plan's pipe table is split across cells by `tableCells`, so `bkit ledgers triage` reads a cut-short `Excluded item` and shifted columns for the owner's own non-goal","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plan-blocks.ts:138: An issue `Out of Scope` item holding a `|`, even GFM-escaped as `\\|`, copied word for word into the plan's pipe table is split across cells by `tableCells`, so `bkit ledgers triage` reads a cut-short `Excluded item` and shifted columns for the owner's own non-goal. Done when: `tableCells` keeps an escaped `\\|` inside its cell, so `outOfScope` returns a row whose excluded item holds `PASS\\|FAIL` as one 3-cell row with the item whole in `cells[0]`","source":".bkit/core/engine/commands/workflow/plan-blocks.ts:138","status":"TRIAGED"}
+{"schema":3,"ts":1798588125901,"firstTs":1794699116282,"updates":2,"kind":"deferral","key":"803-close-codex-opencode-challenge-low-bkit-core-engine-checks-before-files-ts-158","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["803-close-codex-opencode","1365-cloud-network-open-on-every-host"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A consumer deletes the fingerprint compare from their adopted bootstrap but keeps the template's header comment that names `BKIT_CLOUD_ALLOWLIST_FINGERPRINT`, and `bkit check` stays silent","description":"LOW build challenge finding at .bkit/core/engine/checks/before/files.ts:158: A consumer deletes the fingerprint compare from their adopted bootstrap but keeps the template's header comment that names `BKIT_CLOUD_ALLOWLIST_FINGERPRINT`, and `bkit check` stays silent. Done when: `detectCloudBootstrapFingerprintMissing` matches the variable only on non-comment lines (drop lines matching `^\\s*#` first, as `detectPlaywrightReporterHostile` in the same file does), so a copy that mentions the variable only in a comment (the template's own lines 21-22 `# Customise: the BKIT_CLOUD_ALLOWLIST_FINGERPRINT block ...`) is still reported, while a customised copy that reads it in code raises nothing.","source":".bkit/core/engine/checks/before/files.ts:158","status":"CLOSED"}
+{"schema":3,"ts":1798588125906,"firstTs":1794710170700,"updates":2,"kind":"deferral","key":"803-close-codex-opencode-challenge-low-bkit-core-engine-install-cloud-env-ts-711","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["803-close-codex-opencode","1365-cloud-network-open-on-every-host"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An operator follows the Claude paste note and sets `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` \"in the setup script\", and every session then warns that the variable is not set","description":"LOW build challenge finding at .bkit/core/engine/install/cloud-env.ts:711: An operator follows the Claude paste note and sets `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` \"in the setup script\", and every session then warns that the variable is not set. Done when: The `renderCloudNetworkAllowlist` note names only the environment's **Environment variables** field as the place to set `BKIT_CLOUD_ALLOWLIST_FINGERPRINT`, matching `.bkit/core/.bkit/cloud.md` § Network access step 4. Today it offers \"(or the setup script)\", but the setup script runs once as root and is snapshotted (`cloud.md:98`), so an `export` there never reaches the SessionStart hook's environment, and `bkit upgrade` re-stamps the generated script for a fresh paste (`cloud.md:137`), which drops a hand-added line.","source":".bkit/core/engine/install/cloud-env.ts:711","status":"CLOSED"}
+{"schema":3,"ts":1798588125908,"firstTs":1794710170710,"updates":2,"kind":"deferral","key":"803-close-codex-opencode-challenge-low-bkit-core-engine-install-cloud-env-ts-877","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["803-close-codex-opencode","1365-cloud-network-open-on-every-host"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An operator rotates `BKIT_GH_TOKEN` by re-pasting § 4 of `.claude/bkit-cloud.md` into the Environment variables field, the hand-added `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` line is wiped, and the fingerprint compare silently stops matching","description":"LOW build challenge finding at .bkit/core/engine/install/cloud-env.ts:877: An operator rotates `BKIT_GH_TOKEN` by re-pasting § 4 of `.claude/bkit-cloud.md` into the Environment variables field, the hand-added `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` line is wiped, and the fingerprint compare silently stops matching. Done when: The owner decides whether the Claude § 4 environment-variables block (`writeClaudeCloudDoc`, `@@CLOUD_ENV_VARS@@`) carries `BKIT_CLOUD_ALLOWLIST_FINGERPRINT=<fingerprint>` so a re-paste keeps it, or whether the § 2 note and `cloud.md` § Network access tell the operator to re-add the line after every § 4 paste. No agent can settle it, because the plan decided `renderCloudEnvBlock` stays unchanged (it is shared with the Cursor and Codex docs), and changing that is a plan change. Today the variable lives only in the § 2 prose, while § 4 is the block bkit tells operators to paste whole.","source":".bkit/core/engine/install/cloud-env.ts:877","status":"CLOSED"}
+{"schema":3,"ts":1798591697308,"firstTs":1798591697308,"updates":1,"kind":"deferral","key":"1334-owner-waits-idle-landing-review-low-owner-wait-end","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"landing-review"},"references":["1334-owner-waits-idle","https://github.com/cbartens/bkit/issues/1334#issuecomment-8204645292"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An owner wait can end too early in the count when the manager answers one of several questions first, and the manage files do not say how to end a wait on a question that has no decision file","description":"Two LOW findings of the landing review. (1) `ownerStops` in `.bkit/core/engine/commands/workflow/time-split.ts` ends a pause at the first answer. When one pause holds several questions and the manager answers one of them after asking the owner the others, the rest of the owner's wait is counted as idle. In the old logs this happened in 1 of 333 pauses. The accepted plan says that the first answer closes a pause. (2) The five `manage` files say how to start the wait for a relayed question, but not how to end it when the question has no decision file, so no answer row closes it. Related: `hasOpenOwnerPause` in `.bkit/core/engine/commands/workflow/decisions.ts` still takes only `owner-answer` as the end of a pause, so a manager approval in a debug run can write one `owner-answer` row more than needed. The count ignores that row, because the first closing row wins. Done when: a pause with several questions stays open until the owner's last open question is answered, the five `manage` files name the row that ends a relayed wait with no decision file, and `hasOpenOwnerPause` closes a pause on the same rows as `ownerStops`. The wording in the `manage` files needs the owner's approval.","source":".bkit/core/engine/commands/workflow/time-split.ts:179","status":"OPEN"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 98b1ac661..bbba334b4 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -516,6 +516,51 @@
 {"schema":3,"ts":1798550906991,"firstTs":1798550906991,"updates":1,"kind":"failure","key":"debug-pass-with-no-tests-run","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md","https://github.com/cbartens/bkit/issues/980",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/workflows/bkit-debug.md"],"category":"agentic","severity":"HIGH","status":"TRIAGED","summary":"A debug run reads exit 0 as PASS even when the gate ran no tests, so a failure can be reported as fixed","description":".bkit/core/engine/commands/workflow/tests.ts:3182 turns exit 0 into PASS with no count of tests that ran, and .bkit/core/workflows/bkit-debug.md:487 and :507 then route PASS to Step 10. .bkit/templates/.husky/pre-push:12 still recommends a changed-packages filter for the gate scripts, which can select nothing. #980 covers a debug run ending as PASS without a fix, but does not mention zero tests, so it is a partial home.","remediation":"Report how many tests ran in bkit tests run, and do not route a debug run to PASS on zero."}
 {"schema":3,"ts":1798550906993,"firstTs":1798550906993,"updates":1,"kind":"failure","key":"no-worktree-run-refuses-to-start-on-dev","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/worktrees.ts"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"A design, plan or build run without worktrees refuses to start on dev and does not switch to the feature branch","description":".bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev.","remediation":"Switch to the feature branch first in worktrees setup, as it already does for ship."}
 {"schema":3,"ts":1798550906994,"firstTs":1798550906994,"updates":1,"kind":"failure","key":"ship-handover-posted-with-pending-text","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/workflows/bkit-ship.md"],"category":"agentic","severity":"LOW","status":"TRIAGED","summary":"Ship can post a failure handover that still holds PENDING placeholders","description":".bkit/core/engine/commands/workflow/workflows.ts:1464-1466 accepts a handover that exists and is not empty, and .bkit/core/workflows/bkit-ship.md:133-142 has no check for leftover PENDING text before posting it.","remediation":"Refuse a handover with PENDING text in bkit workflows fail."}
+{"schema":3,"ts":1798552495030,"firstTs":1796534373775,"updates":9,"kind":"failure","key":"vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["https://github.com/cbartens/bkit/issues/1194","https://github.com/nodejs/node/issues/62393","https://github.com/nodejs/node/pull/65753","https://github.com/nodejs/node/commit/fb0d0ca28993802d67360edc84d467fe3ccdc20b","https://chromium.googlesource.com/v8/v8/+/0b94a9fd23ba",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts",".nvmrc","package.json","#1320 — Set a Node floor that excludes the worker crash","https://github.com/cbartens/bkit/issues/1320"],"category":"flaky-test","severity":"MEDIUM","summary":"The Vitest worker running `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` crashes with a SIGSEGV now and then on Node v24.16.0 because of a V8 garbage-collector bug in Sparkplug's `BaselineOutOfLinePrologue` that Node v24.22.0 fixes; the identical rerun passes","description":"Evidence: 9 macOS crash reports, `~/Library/Logs/DiagnosticReports/node-2026-12-06-151738.ips` through `node-2026-12-08-184646.ips` (the last one is the push stopped at 18:46 on 2026-12-08), all show `KERN_INVALID_ADDRESS at 0x000000000000000e` on the main thread of a Vitest fork worker, with the stack `ClearStaleLeftTrimmedPointerVisitor::VisitRootPointers` <- `InternalFrame::Iterate` <- `Heap::IterateRoots` <- MarkCompact (8) or Scavenge (1) <- `StackGuard::HandleInterrupts` <- `Runtime_StackGuardWithGap` <- `Builtins_BaselineOutOfLinePrologue`. This matches nodejs/node#62393 (\"Crash in V8 GC on v24.x and earlier\", fault at `0xe`). The cause is V8 commit 0b94a9fd23ba \"[leaptiering] Fix BaselineOutOfLinePrologue builtin\": with leaptiering on and the sandbox off (Node 24's build), the Sparkplug prologue saves a call register that the caller never filled into a GC-visible frame slot, so a GC that starts at that prologue's stack check reads a stale value as a heap pointer. `ClearStaleLeftTrimmedPointerVisitor` is only the first visitor to read the slot; no left-trimming (`shift`/`splice(0)`) in bkit code is involved, and nothing in `.bkit/core/hooks/guardrails-tiers.js` or the test does it on a large array. Node ships the backport as commit fb0d0ca289 (PR #65753), listed under \"2026-10-14, Version 24.22.0\" in `doc/changelogs/CHANGELOG_V24.md`. Reproduction on 2026-12-08 (Node v24.16.0, V8 13.6.233.17-node.49, macOS 26.6.2, Vitest 5.1.0, all under `bkit-machine-lock.sh run --lock tests`): `pnpm exec vitest run .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts --execArgv=--stress-incremental-marking` crashed 6 of 6 runs, as did `--execArgv=--always-sparkplug --execArgv=--stress-incremental-marking` (12 of 12 over two batches); macOS wrote 16 crash reports for these 18 crashed runs (`node-2026-12-08-190453.ips` through `node-2026-12-08-191723.ips`), all with the identical stack and fault address; with `--stress-incremental-marking --no-sparkplug` it passed 6 of 6 (57 of 57 tests); the same `--always-sparkplug --stress-incremental-marking` run on Node v22.23.2 passed 6 of 6; plain runs passed 10 of 10. The same stress flag did not crash `.bkit/core/engine/shared/egress.test.ts` (3 of 3), a plain-JS probe (6 of 6) or a probe that loads the hook parts into fresh `vm` contexts outside Vitest (5 of 5), so this test file only raises the odds (it builds a fresh `vm` context and recompiles about 4,000 lines of hook source for most of its 57 tests, which means many GCs in a process full of Sparkplug code); no bkit code pattern was found to remove. Note: `--no-sparkplug` is refused in `NODE_OPTIONS` (`node: --no-sparkplug is not allowed in NODE_OPTIONS`). Locally `fnm` defaults to v24.16.0; `.nvmrc` says `24` and `package.json` engines say `>=24`. Recurrence 2026-12-11 (build 1180-rules-one-decision, holistic gate attempt 1, Node v24.16.0): the Vitest worker running this file exited with SIGSEGV at load average about 21 while parallel builds shared the machine; 180 of 181 test files and 10814 tests passed, and the file alone then passed 61 of 61 at load 6. Log: `docs/plans/202612/logs/1180-rules-one-decision/build-holistic-gate-1-1.md` (line 7359). Re-opened 2026-12-21: the issue it pointed at is closed. Node 24.22.0 fixes the crash and this machine runs it, but the repo sets no Node floor (suggested issue 7 of docs/audits/202612/failures.md), so a consumer on an older Node still hits it; the stress run #481 asks for has not been run. Tracked by #1320 (Set a Node floor that excludes the worker crash), filed 2026-12-21 from the 202612 triage audit. Closed 2026-12-29: the repo floor is now Node 24.22.0 (`engines.node`, `.nvmrc`, `engineStrict`). On Node v24.22.2, Linux (Ubuntu 24.04, x86_64), the `--execArgv=--stress-incremental-marking` reproduction passed 6 of 6 consecutive runs (75 of 75 tests, no SIGSEGV), with the test process stripped of root's file-permission override. An earlier series of six had no SIGSEGV either; one run failed on the timing test recorded as `advance-glob-linear-test-hits-guard-deadline-on-slow-machine`. Not run on macOS, where the crash was recorded.","rootCause":"V8 13.6 bug in Node 24 before v24.22.0: `Builtins_BaselineOutOfLinePrologue` pushes `kJavaScriptCallDispatchHandleRegister` as a tagged slot even though Node's JS linkage never fills it, so a GC started from the prologue's stack-guard interrupt dereferences a stale value (fault address 0xe).","remediation":"Owner: run the local gates on Node >= 24.22.0 (the newest 24.x LTS in the changelog is 24.23.0, 2026-11-30), e.g. `fnm install 24.23.0 && fnm default 24.23.0`, and consider raising `package.json` engines to `>=24.22.0`. Check after the upgrade: the 6-run `--execArgv=--stress-incremental-marking` reproduction above must pass 6 of 6; then close this row. Disabling Sparkplug in the Vitest workers would hide the crash by turning off what raises it, so it is not the fix.","status":"CLOSED"}
+{"schema":3,"ts":1798552495033,"firstTs":1798547908432,"updates":2,"kind":"failure","key":"advance-glob-linear-test-hits-guard-deadline-on-slow-machine","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["https://github.com/cbartens/bkit/issues/1365",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"'advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny' failed once in a pre-push run on Codex Cloud and stopped the push","description":"One of 11,120 unit tests failed. classifyShell answered tier refuse-once with id analysis-deadline, where the test expects tier deny with id live-file-write. The test took 2,097 ms. Recurrence 2026-12-29: failed 1 of 12 runs on Linux, Node v24.22.2, under `--execArgv=--stress-incremental-marking`; the next six runs passed.","rootCause":"The guard stops its analysis at a time limit and then holds the command once. The test runs a 56 KB command against the real clock, so a slow machine reaches that limit first.","remediation":"Give this test the controlled CPU clock that the neighbouring deadline tests use, so that it checks the answer and not the machine's speed."}
+{"schema":3,"ts":1798554545968,"firstTs":1796534373775,"updates":10,"kind":"failure","key":"vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-holistic-gate"},"references":["https://github.com/cbartens/bkit/issues/1194","https://github.com/nodejs/node/issues/62393","https://github.com/nodejs/node/pull/65753","https://github.com/nodejs/node/commit/fb0d0ca28993802d67360edc84d467fe3ccdc20b","https://chromium.googlesource.com/v8/v8/+/0b94a9fd23ba",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts",".nvmrc","package.json","#1320 — Set a Node floor that excludes the worker crash","https://github.com/cbartens/bkit/issues/1320"],"category":"flaky-test","severity":"MEDIUM","summary":"The Vitest worker running `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` crashes with a SIGSEGV now and then on Node v24.16.0 because of a V8 garbage-collector bug in Sparkplug's `BaselineOutOfLinePrologue` that Node v24.22.0 fixes; the identical rerun passes","description":"Evidence: 9 macOS crash reports, `~/Library/Logs/DiagnosticReports/node-2026-12-06-151738.ips` through `node-2026-12-08-184646.ips` (the last one is the push stopped at 18:46 on 2026-12-08), all show `KERN_INVALID_ADDRESS at 0x000000000000000e` on the main thread of a Vitest fork worker, with the stack `ClearStaleLeftTrimmedPointerVisitor::VisitRootPointers` <- `InternalFrame::Iterate` <- `Heap::IterateRoots` <- MarkCompact (8) or Scavenge (1) <- `StackGuard::HandleInterrupts` <- `Runtime_StackGuardWithGap` <- `Builtins_BaselineOutOfLinePrologue`. This matches nodejs/node#62393 (\"Crash in V8 GC on v24.x and earlier\", fault at `0xe`). The cause is V8 commit 0b94a9fd23ba \"[leaptiering] Fix BaselineOutOfLinePrologue builtin\": with leaptiering on and the sandbox off (Node 24's build), the Sparkplug prologue saves a call register that the caller never filled into a GC-visible frame slot, so a GC that starts at that prologue's stack check reads a stale value as a heap pointer. `ClearStaleLeftTrimmedPointerVisitor` is only the first visitor to read the slot; no left-trimming (`shift`/`splice(0)`) in bkit code is involved, and nothing in `.bkit/core/hooks/guardrails-tiers.js` or the test does it on a large array. Node ships the backport as commit fb0d0ca289 (PR #65753), listed under \"2026-10-14, Version 24.22.0\" in `doc/changelogs/CHANGELOG_V24.md`. Reproduction on 2026-12-08 (Node v24.16.0, V8 13.6.233.17-node.49, macOS 26.6.2, Vitest 5.1.0, all under `bkit-machine-lock.sh run --lock tests`): `pnpm exec vitest run .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts --execArgv=--stress-incremental-marking` crashed 6 of 6 runs, as did `--execArgv=--always-sparkplug --execArgv=--stress-incremental-marking` (12 of 12 over two batches); macOS wrote 16 crash reports for these 18 crashed runs (`node-2026-12-08-190453.ips` through `node-2026-12-08-191723.ips`), all with the identical stack and fault address; with `--stress-incremental-marking --no-sparkplug` it passed 6 of 6 (57 of 57 tests); the same `--always-sparkplug --stress-incremental-marking` run on Node v22.23.2 passed 6 of 6; plain runs passed 10 of 10. The same stress flag did not crash `.bkit/core/engine/shared/egress.test.ts` (3 of 3), a plain-JS probe (6 of 6) or a probe that loads the hook parts into fresh `vm` contexts outside Vitest (5 of 5), so this test file only raises the odds (it builds a fresh `vm` context and recompiles about 4,000 lines of hook source for most of its 57 tests, which means many GCs in a process full of Sparkplug code); no bkit code pattern was found to remove. Note: `--no-sparkplug` is refused in `NODE_OPTIONS` (`node: --no-sparkplug is not allowed in NODE_OPTIONS`). Locally `fnm` defaults to v24.16.0; `.nvmrc` says `24` and `package.json` engines say `>=24`. Recurrence 2026-12-11 (build 1180-rules-one-decision, holistic gate attempt 1, Node v24.16.0): the Vitest worker running this file exited with SIGSEGV at load average about 21 while parallel builds shared the machine; 180 of 181 test files and 10814 tests passed, and the file alone then passed 61 of 61 at load 6. Log: `docs/plans/202612/logs/1180-rules-one-decision/build-holistic-gate-1-1.md` (line 7359). Re-opened 2026-12-21: the issue it pointed at is closed. Node 24.22.0 fixes the crash and this machine runs it, but the repo sets no Node floor (suggested issue 7 of docs/audits/202612/failures.md), so a consumer on an older Node still hits it; the stress run #481 asks for has not been run. Tracked by #1320 (Set a Node floor that excludes the worker crash), filed 2026-12-21 from the 202612 triage audit. Closed 2026-12-29: the repo floor is now Node 24.22.0 (`engines.node`, `.nvmrc`, `engineStrict`). On Node v24.22.2, Linux (Ubuntu 24.04, x86_64), the `--execArgv=--stress-incremental-marking` reproduction passed 6 of 6 consecutive runs (75 of 75 tests, no SIGSEGV), with the test process stripped of root's file-permission override. An earlier series of six had no SIGSEGV either; one run failed on the timing test recorded as `advance-glob-linear-test-hits-guard-deadline-on-slow-machine`. On macOS (Darwin 27.2.0), where the crash was recorded, Node v24.22.0 passed the same reproduction 6 of 6 on 2026-12-29 at 14:25Z (75 of 75 tests each), and macOS wrote no new crash report. The macOS result is the evidence for the fix: on the Linux machine the affected Node v24.16.0 also passed 6 of 6, so a pass there does not tell a fixed Node from an affected one.","rootCause":"V8 13.6 bug in Node 24 before v24.22.0: `Builtins_BaselineOutOfLinePrologue` pushes `kJavaScriptCallDispatchHandleRegister` as a tagged slot even though Node's JS linkage never fills it, so a GC started from the prologue's stack-guard interrupt dereferences a stale value (fault address 0xe).","remediation":"Fixed by the Node floor: `package.json` `engines.node` is `>=24.22.0`, and `engineStrict: true` in `pnpm-workspace.yaml` makes pnpm refuse to run this repo's scripts on an older Node. If the crash returns on a supported Node, run the 6-run `--execArgv=--stress-incremental-marking` reproduction above on macOS. Disabling Sparkplug in the Vitest workers would hide the crash by turning off what raises it, so it is not the fix.","status":"CLOSED"}
+{"schema":3,"ts":1798580628552,"firstTs":1796534373775,"updates":11,"kind":"failure","key":"vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["https://github.com/cbartens/bkit/issues/1194","https://github.com/nodejs/node/issues/62393","https://github.com/nodejs/node/pull/65753","https://github.com/nodejs/node/commit/fb0d0ca28993802d67360edc84d467fe3ccdc20b","https://chromium.googlesource.com/v8/v8/+/0b94a9fd23ba",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts",".nvmrc","package.json","#1320 — Set a Node floor that excludes the worker crash","https://github.com/cbartens/bkit/issues/1320"],"category":"flaky-test","severity":"MEDIUM","summary":"The Vitest worker running `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` crashes with a SIGSEGV now and then on Node v24.16.0 because of a V8 garbage-collector bug in Sparkplug's `BaselineOutOfLinePrologue` that Node v24.22.0 fixes; the identical rerun passes","description":"Evidence: 9 macOS crash reports, `~/Library/Logs/DiagnosticReports/node-2026-12-06-151738.ips` through `node-2026-12-08-184646.ips` (the last one is the push stopped at 18:46 on 2026-12-08), all show `KERN_INVALID_ADDRESS at 0x000000000000000e` on the main thread of a Vitest fork worker, with the stack `ClearStaleLeftTrimmedPointerVisitor::VisitRootPointers` <- `InternalFrame::Iterate` <- `Heap::IterateRoots` <- MarkCompact (8) or Scavenge (1) <- `StackGuard::HandleInterrupts` <- `Runtime_StackGuardWithGap` <- `Builtins_BaselineOutOfLinePrologue`. This matches nodejs/node#62393 (\"Crash in V8 GC on v24.x and earlier\", fault at `0xe`). The cause is V8 commit 0b94a9fd23ba \"[leaptiering] Fix BaselineOutOfLinePrologue builtin\": with leaptiering on and the sandbox off (Node 24's build), the Sparkplug prologue saves a call register that the caller never filled into a GC-visible frame slot, so a GC that starts at that prologue's stack check reads a stale value as a heap pointer. `ClearStaleLeftTrimmedPointerVisitor` is only the first visitor to read the slot; no left-trimming (`shift`/`splice(0)`) in bkit code is involved, and nothing in `.bkit/core/hooks/guardrails-tiers.js` or the test does it on a large array. Node ships the backport as commit fb0d0ca289 (PR #65753), listed under \"2026-10-14, Version 24.22.0\" in `doc/changelogs/CHANGELOG_V24.md`. Reproduction on 2026-12-08 (Node v24.16.0, V8 13.6.233.17-node.49, macOS 26.6.2, Vitest 5.1.0, all under `bkit-machine-lock.sh run --lock tests`): `pnpm exec vitest run .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts --execArgv=--stress-incremental-marking` crashed 6 of 6 runs, as did `--execArgv=--always-sparkplug --execArgv=--stress-incremental-marking` (12 of 12 over two batches); macOS wrote 16 crash reports for these 18 crashed runs (`node-2026-12-08-190453.ips` through `node-2026-12-08-191723.ips`), all with the identical stack and fault address; with `--stress-incremental-marking --no-sparkplug` it passed 6 of 6 (57 of 57 tests); the same `--always-sparkplug --stress-incremental-marking` run on Node v22.23.2 passed 6 of 6; plain runs passed 10 of 10. The same stress flag did not crash `.bkit/core/engine/shared/egress.test.ts` (3 of 3), a plain-JS probe (6 of 6) or a probe that loads the hook parts into fresh `vm` contexts outside Vitest (5 of 5), so this test file only raises the odds (it builds a fresh `vm` context and recompiles about 4,000 lines of hook source for most of its 57 tests, which means many GCs in a process full of Sparkplug code); no bkit code pattern was found to remove. Note: `--no-sparkplug` is refused in `NODE_OPTIONS` (`node: --no-sparkplug is not allowed in NODE_OPTIONS`). Locally `fnm` defaults to v24.16.0; `.nvmrc` says `24` and `package.json` engines say `>=24`. Recurrence 2026-12-11 (build 1180-rules-one-decision, holistic gate attempt 1, Node v24.16.0): the Vitest worker running this file exited with SIGSEGV at load average about 21 while parallel builds shared the machine; 180 of 181 test files and 10814 tests passed, and the file alone then passed 61 of 61 at load 6. Log: `docs/plans/202612/logs/1180-rules-one-decision/build-holistic-gate-1-1.md` (line 7359). Re-opened 2026-12-21: the issue it pointed at is closed. Node 24.22.0 fixes the crash and this machine runs it, but the repo sets no Node floor (suggested issue 7 of docs/audits/202612/failures.md), so a consumer on an older Node still hits it; the stress run #481 asks for has not been run. Tracked by #1320 (Set a Node floor that excludes the worker crash), filed 2026-12-21 from the 202612 triage audit. Closed 2026-12-29: the repo floor is now Node 24.22.0 (`engines.node`, `engineStrict`), and `.nvmrc` pins Node 24.24.0 for development. On Node v24.22.2, Linux (Ubuntu 24.04, x86_64), the `--execArgv=--stress-incremental-marking` reproduction passed 6 of 6 consecutive runs (75 of 75 tests, no SIGSEGV), with the test process stripped of root's file-permission override. An earlier series of six had no SIGSEGV either; one run failed on the timing test recorded as `advance-glob-linear-test-hits-guard-deadline-on-slow-machine`. On macOS (Darwin 27.2.0), where the crash was recorded, Node v24.22.0 passed the same reproduction 6 of 6 on 2026-12-29 at 14:25Z (75 of 75 tests each), and macOS wrote no new crash report. Node v24.24.0 passed the same reproduction on macOS (Darwin 27.2.0) on 2026-12-29 at 21:21Z: 6 of 6 runs, 75 of 75 tests each, and no new crash report. The macOS result is the evidence for the fix: on the Linux machine the affected Node v24.16.0 also passed 6 of 6, so a pass there does not tell a fixed Node from an affected one.","rootCause":"V8 13.6 bug in Node 24 before v24.22.0: `Builtins_BaselineOutOfLinePrologue` pushes `kJavaScriptCallDispatchHandleRegister` as a tagged slot even though Node's JS linkage never fills it, so a GC started from the prologue's stack-guard interrupt dereferences a stale value (fault address 0xe).","remediation":"Fixed by the Node floor: `package.json` `engines.node` is `>=24.22.0`, and `engineStrict: true` in `pnpm-workspace.yaml` makes pnpm refuse to run this repo's scripts on an older Node. If the crash returns on a supported Node, run the 6-run `--execArgv=--stress-incremental-marking` reproduction above on macOS. Disabling Sparkplug in the Vitest workers would hide the crash by turning off what raises it, so it is not the fix.","status":"CLOSED"}
 {"schema":3,"ts":1798584159623,"firstTs":1798584159623,"updates":1,"kind":"failure","key":"claude-deny-git-push-plus-matches-later-text","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1320","https://github.com/cbartens/bkit/issues/1399",".claude/settings.json"],"category":"tooling","severity":"MEDIUM","status":"OPEN","summary":"The Claude deny pattern `Bash(git push * +*)` also refuses commands that push nothing with force, because it matches any ` +` after `git push` in the same command text.","description":"In managed run #1147 a cloud worker's plain push was denied because the same shell call later ran `date -u +%FT%TZ`. A read-only text search whose pattern held the words was refused as well. A deny rule has no retry, so the build stopped for 41 minutes and asked the owner (Q15). Checked with a harmless copy of the pattern on `ls`: same refusal text.","remediation":"Decide whether the pattern can go, because the guard hook already denies a `+ref` force push by reading the parsed command. If it stays, narrow it. Done when: a plain push followed by `date +%F` in one call runs, and `git push origin +dev` is still denied on Claude."}
 {"schema":3,"ts":1798584159624,"firstTs":1798584159624,"updates":1,"kind":"failure","key":"decisions-route-rerun-in-cloud-records-manager-answer-as-owner","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1318",".bkit/core/engine/commands/workflow/decisions.ts","https://github.com/cbartens/bkit/issues/1293"],"category":"correctness","severity":"MEDIUM","status":"OPEN","summary":"In a cloud build of a managed run, `bkit decisions route --rerun` records the manager's answer as the owner's, because the clone holds no `active` file.","description":"`answerRerun` in `.bkit/core/engine/commands/workflow/decisions.ts` writes `by: manager` only when `managedRunFor` finds the run's `active` file in the outbox under the Git folder. That file exists only on the manager's computer. In the cloud build of #1318 the manager directed the rerun of a red gate, and the `decision-answer` row of `build-decision-1-2.md` holds `by: owner`. The answer text says \"the owner resumed the run\" in every case, also with `by: manager`.","remediation":"Give a cloud worker a way to state that its run is managed, such as `--by=manager` on `route --rerun`, and let the answer text name who answered. Done when: a rerun directed by the manager in a clone without an `active` file writes `by: manager`, and its text does not name the owner."}
 {"schema":3,"ts":1798584071142,"firstTs":1798584071142,"updates":1,"kind":"failure","key":"ledgers-triage-tests-carried-over-out-of-goal-challenge-row","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"references":["1318-protect-github-token",".bkit/core/engine/commands/workflow/ledgers.ts",".bkit/jsonl.md","1041-host-neutral-install-challenge-out-of-goal-bkit-core-engine-checks-after-github-ts-104-d527f2be"],"category":"correctness","severity":"LOW","status":"OPEN","summary":"`bkit ledgers triage` marks an out-of-goal challenge deferral `unjustified` when another feature's build challenge wrote it","description":".bkit/jsonl.md § Deferral Reason says the four tests never apply to an `out-of-goal` row from `build-challenge`. The exemption at .bkit/core/engine/commands/workflow/ledgers.ts:3107-3111 holds only when the row's key starts with the feature or issue being triaged. When the issue filed for such a finding is built, triage for that later feature tests the row and appends an `unjustified` verdict, which every later row must carry. Seen on 2026-12-30 in the deferred sweep of 1318-protect-github-token, on the row that 1041-host-neutral-install's challenge wrote. Effect: the unjustified rate counts one deferral too many.","remediation":"Exempt every `out-of-goal` row whose key holds `-challenge-out-of-goal-`, whichever feature wrote it, with a test that triages feature B over a row from feature A.","source":".bkit/core/engine/commands/workflow/ledgers.ts:3107"}
+{"schema":3,"ts":1798589578821,"firstTs":1798555696645,"updates":2,"kind":"failure","key":"husky-pre-push-no-direnv-tests-link-claude-rm-stand-in","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts","1318","1334","https://github.com/cbartens/bkit/issues/1399"],"category":"testing","severity":"LOW","status":"OPEN","summary":"Two husky-pre-push tests without direnv fail with exit 127 in a Claude Code session, because they link Claude Code's rm stand-in into a folder where it finds no real rm","description":"'direnv not on PATH → gates run, no warning' and 'no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it' fail on every run in a Claude Code cloud session. Both pass in CI on the same base commit.","rootCause":"pathWithoutDirenv links the first match of every tool on PATH into one folder. Claude Code puts a stand-in for rm first on PATH. Started from that folder, it finds no other rm, prints 'rm: command not found' and exits 127.","remediation":"In pathWithoutDirenv, keep each PATH folder as it is and link only a folder that holds direnv. A scratch copy of the steps passed that way with the stand-in still in place."}
+{"schema":3,"ts":1798586728166,"firstTs":1797820025525,"updates":2,"kind":"failure","key":"later-group-takeover-invisible-to-gate-rerun","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["1288","1288-opencode-v2-plugins","1300","https://github.com/cbartens/bkit/issues/1300","docs/plans/202612/logs/1288-opencode-v2-plugins/build-decision-1-4.md",".bkit/core/workflows/bkit-build.md","#1316"],"category":"tooling","severity":"MEDIUM","summary":"A takeover task for a planned test that keeps a group's gate red cannot fix that gate: the group cap forces it into a later group, and the gate rerun ignores later groups","description":"Group 1's gate failed only on a type error inside a planned Task 2 test (TS2339 at gateguard-opencode.test.ts:1180). The Step 9 fixer may not rewrite a planned test, so the fix needs a takeover task whose TEST FIRST names the same test. Group 1 already held the 5-task cap, so the takeover (Task 7) went into group 2. At decision pause 4 a Try again then routed with granted: false, gateRerun: true and pendingTakeovers: false: the rerun only looks for pending takeovers in the current group, so it would re-run group 1's gate with the error still in place and loop back to the same pause. Recording the answer also needed `--point=build.verify` on `decisions apply --by=headless --answer=Q1=A`; without it the command exited 2 ('--by=headless needs --point').","rootCause":"`pendingTakeovers` in `decisions route` is scoped to the current group, and the group cap (`bkit.workflows.tasks.maxPerGroup`) stops a takeover from joining a full current group. No route lets a later group's takeover run before an earlier group's gate rerun.","remediation":"Open. Let a gate rerun run a pending takeover of a test owned by the current group, whatever group the takeover sits in, or let a takeover join a full current group above the cap. Related: #1300 (A manager's answer can only be recorded as headless or owner, https://github.com/cbartens/bkit/issues/1300).","status":"TRIAGED"}
+{"schema":3,"ts":1798586728169,"firstTs":1798550778831,"updates":2,"kind":"failure","key":"symlink-entrypoint-noop","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/templates/scripts/ci/bkit-gate-changed.mjs",".bkit/templates/scripts/ci/bkit-test-awake.mjs",".bkit/templates/scripts/secrets/bkit-secrets.mjs","#1400"],"category":"correctness","severity":"HIGH","status":"TRIAGED","summary":"Gate scripts called by absolute path through a symlinked folder do nothing and exit 0, so the gate reads as passed","description":".bkit/templates/scripts/ci/bkit-gate-changed.mjs:632 and .bkit/templates/scripts/ci/bkit-test-awake.mjs:359 start only when the script path equals its resolved path. Tried with a two-line copy: called by absolute path through a symlinked folder, both conditions are false, so the script does nothing and exits 0. Relative calls work.","remediation":"Compare real paths (`fs.realpathSync(process.argv[1])`), as .bkit/templates/scripts/secrets/bkit-secrets.mjs:896 does, in every template with this guard."}
+{"schema":3,"ts":1798586728170,"firstTs":1798550778834,"updates":2,"kind":"failure","key":"tracker-comment-nonfatal-friction","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/tracker.ts",".bkit/core/engine/commands/workflow/locks.ts",".bkit/core/engine/ledgers/journal.ts",".bkit/core/.bkit/providers.md","#1409"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A tracker comment that still lands by its fallback writes a friction row each time, without the real reason","description":".bkit/core/engine/commands/workflow/tracker.ts:1762 writes a friction row through commentDiagnostic (tracker.ts:1604-1660) every time a step comment cannot take the publication lock, although a standalone comment is then posted. .bkit/core/engine/commands/workflow/locks.ts:179 returns no lock at once when `ps` or the git directory cannot be read, and locks.ts:212-215 does the same when the lock file cannot be written. Repeats for two reasons: (1) nothing limits it to once per run; (2) recurrence() (.bkit/core/engine/ledgers/journal.ts:289, {...prior, ts, ...}) copies the previous row, so version, workflow and reference stay frozen at the first occurrence. Every lock row falls on a day of Codex-run workflows, where .git is read-only (.bkit/core/.bkit/providers.md:64); that cause is likely, not proven, because the row drops the reason. #1145 moves the lock out of .git but keeps the row.","remediation":"In .bkit/core/engine/commands/workflow/tracker.ts commentDiagnostic: write no friction row when the comment still lands by the fallback (log line only), at most one row per run and stage otherwise, and put the real reason in the description. Return the reason from acquirePublicationLock in .bkit/core/engine/commands/workflow/locks.ts. #1145 then removes the likely cause."}
+{"schema":3,"ts":1798586728171,"firstTs":1796956838858,"updates":3,"kind":"failure","key":"steps-finish-bkit-generate-exit-1-flaky","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":[".bkit/friction.jsonl","steps-finish-generate/build-plan-gaps-remediate-holistic","docs/plans/202612/logs/885-necessity-simplicity-across/status.jsonl","#1197 — Most task groups fail first verify; half only on docs or missed checks","https://github.com/cbartens/bkit/issues/1197","#1409"],"category":"testing","severity":"LOW","status":"TRIAGED","summary":"bkit:generate exited 1 when bkit steps finish ran it for build-plan-gaps-remediate-holistic, then passed on a manual rerun at the next commit; flaky.","description":"During the 885 build, `bkit steps finish --step=build-plan-gaps-remediate-holistic` ran the repo's `bkit:generate` and it exited 1, recorded as friction row steps-finish-generate/build-plan-gaps-remediate-holistic: \"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.\" The failing output was not captured. One manual rerun of `pnpm bkit:generate` at 9632d40b0 exited 0 and left the tree unchanged. Machine load was 25 to 47 from parallel builds around that time. Not investigated. Belongs in the scope of #1197 (Most task groups fail first verify; half only on docs or missed checks); the addition was proposed on that issue on 2026-12-21: Cite this key as one instance, and confirm whether its exit 1 was the `instructions.ts --write` abort #1197 diagnoses. Basis: Item 1: \"`steps finish` then logs `exited 1: the step lands anyway` (51 rows in `.bkit/friction.jsonl`)\"; Task 2 makes `steps finish` stop landing a failed `bkit:generate`. This row is one of those exits, cause not captured."}
+{"schema":3,"ts":1798586728172,"firstTs":1798550778803,"updates":2,"kind":"failure","key":"github-token-rejected-no-fallback","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/tracker.ts","#1410"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A rejected BKIT_GH_TOKEN stops every tracker read, because the GitHub MCP fallback uses the same token","description":".bkit/core/engine/commands/workflow/tracker.ts:213-216 (ghEnv) always replaces gh's own sign-in with BKIT_GH_TOKEN when it is set. A stale token gives HTTP 401 and exit 80, and the written fallback, the GitHub MCP, uses the same token and fails too. Two searches (keyring, GH_TOKEN) found no retry without the token. The stale token itself is the user's setup; the dead end is bkit's.","remediation":"In .bkit/core/engine/commands/workflow/tracker.ts, on a 401 with BKIT_GH_TOKEN set, retry once with gh's own sign-in, or print \"BKIT_GH_TOKEN was rejected: rotate it and restart the host\" with the exact command."}
+{"schema":3,"ts":1798586728173,"firstTs":1798550778824,"updates":2,"kind":"failure","key":"fresh-worktree-packages-not-built","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/worktrees.ts","#1403"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A new worktree has no built workspace packages, so its first typecheck or gate fails without a source change","description":".bkit/core/engine/commands/workflow/worktrees.ts:2680 - setup only installs dependencies. Nothing builds the workspace packages or runs a consumer script, so the first typecheck or test fails on missing packages/*/dist.","remediation":"worktrees.ts setup: after the install, run a declared consumer script (for example a new bkit:worktree:setup in package.json) and fail setup if it fails."}
+{"schema":3,"ts":1798586728174,"firstTs":1798259204432,"updates":2,"kind":"failure","key":"planned-test-lock-treats-dev-merge-edit-as-tests-step-edit","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["#1000",".bkit/core/engine/tools/instructions.test.ts","docs/plans/202612/logs/1000-build-one-engine/build-plan-tests-4-log.md","#1413"],"category":"testing","severity":"MEDIUM","status":"TRIAGED","summary":"The planned-test lock blames a dev-merge edit of an earlier task's locked test on the tests step","description":"After `git merge dev` brought dev commit 11cb9e7e0 into feat/1000-build-one-engine, one line of the locked Task 14 test `retired strategy clauses stay recorded and synced carriers match instructions.md` changed (`checkClauses(CLAUSES, CORPUS)` became the equivalent `repoFindings()`). The next `bkit steps finish --step=build-plan-tests` exited 11 (restore the recorded lines). Restoring them in the tests step then exited 15 (the tests step may change only the group's TEST FIRST files). The workflow's re-ask routes end in the Failure Path although the build is sound. Workaround used: the orchestrator committed the one-line restore as its own commit (fd3b9a3d2) and re-applies dev's line at landing. Expected: the lock compares an earlier task's test against the merge result, or accepts edits that arrive in a merge commit."}
+{"schema":3,"ts":1798586728175,"firstTs":1798550778823,"updates":2,"kind":"failure","key":"ship-entry-ci-on-conflicting-pr","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/workflows/bkit-ship.md",".bkit/core/engine/commands/workflow/prs.ts","#1005"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"Ship Step 2 waits for CI on a newly opened PR that conflicts with dev, so no run ever starts","description":".bkit/core/workflows/bkit-ship.md:374-391 (Step 2 sub-step 5) waits 120 s for CI on the PR it just opened. GitHub starts no pull_request run while the PR conflicts, and the no-run exit goes to the Failure Path. Nothing in Step 2 reads `mergeable`; only the merge step does (.bkit/core/engine/commands/workflow/prs.ts:641). #1005 reworks this step but does not mention conflicts.","remediation":"In .bkit/core/workflows/bkit-ship.md Step 2 sub-step 5: when the new PR is CONFLICTING, skip the CI wait and go to Step 4 (Integrate). Could be added to #1005."}
+{"schema":3,"ts":1798586728176,"firstTs":1798550778832,"updates":2,"kind":"failure","key":"gate-started-without-direnv","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/tests.ts","#1403"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"Gates started from an agent shell do not go through direnv, so tests that check env values fail before testing anything","description":".bkit/core/engine/commands/workflow/tests.ts and junit.ts hold no direnv call (grep for \"direnv\" and \"direnv exec\" across the engine finds only worktrees.ts:1721), so a gate started from an agent shell without the env files still fails its env-checked tests.","remediation":"tests.ts and ci/push-gate.ts: when .envrc exists and direnv is installed, start the gate through \"direnv exec .\", as the pre-push hook does."}
+{"schema":3,"ts":1798586728177,"firstTs":1798550778815,"updates":2,"kind":"failure","key":"antigravity-model-unavailable","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/render/hosts.ts",".agents/plugins/bkit/skills/manage/SKILL.md","#1401"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"On Antigravity nothing checks that a helper's pinned model is still offered before the start, so a withdrawn model stops the run","description":".bkit/core/engine/render/hosts.ts:639 starts a helper with its pinned <model>-<effort> through swarm and, when that cannot start, says to report it and leave the role pending. Nothing checks the pin against swarm(action=\"models\") for helpers; only the manage prompt does that, for workers (.agents/plugins/bkit/skills/manage/SKILL.md:85). The model outage itself is Google's.","remediation":"In ANTIGRAVITY_SUBAGENT_PROTOCOL (.bkit/core/engine/render/hosts.ts), check the pin against the live model list before the spawn and name one allowed fallback, recorded in the step. The no-silent-fallback rule is deliberate, so the owner picks the fallback."}
+{"schema":3,"ts":1798586728178,"firstTs":1798550778793,"updates":2,"kind":"failure","key":"design-review-fail-no-repair","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/workflows/bkit-design.md","#1415"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"A design-review FAIL verdict terminates the run with no path to Apply Review, so a draft with fixable CRITICALs forces a full re-run","description":".bkit/core/workflows/bkit-design.md:472 sends any design-review FAIL straight to the Failure Path. The plan workflow applies a fixable FAIL and reviews once more; design has no such route, and nothing checks a FAIL whose CRITICALs all have a stated fix.","remediation":"Give .bkit/core/workflows/bkit-design.md Step 6 the plan workflow's route: a FAIL that a design edit fixes goes to Apply Review and gets one re-review."}
+{"schema":3,"ts":1798586728179,"firstTs":1798550778796,"updates":2,"kind":"failure","key":"ship-docs-sync-commit-scope","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/ledgers.ts",".bkit/core/workflows/bkit-ship.md","#1404"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"Ship's docs sync edits .bkit doc files that ship's bookkeeping commit does not include, so they stay uncommitted","description":".bkit/core/engine/commands/workflow/ledgers.ts:166 stages only docs/*.md plus the repo's ciSkipPaths for --scope=pr; bkit's own ciSkipPaths holds CHANGELOG.md and README.md, so .bkit/* doc edits by the docs sync stay uncommitted. .bkit/core/workflows/bkit-ship.md Step 8 (:663-680) has no check for left-over edits.","remediation":"In .bkit/core/workflows/bkit-ship.md Step 8, commit the paths the docs-sync step reported (or stop on left-over edits) instead of relying on the fixed list in .bkit/core/engine/commands/workflow/ledgers.ts."}
+{"schema":3,"ts":1798586728180,"firstTs":1798550778798,"updates":2,"kind":"failure","key":"ship-bookkeeping-push-refused","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/workflows/bkit-ship.md",".bkit/core/prompts/bkit-ship-update-docs.md","#1404"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"ship docs sync edits a docs table row with padding, so the Step 8 bookkeeping push is refused by format:tables:check","description":".bkit/core/workflows/bkit-ship.md:661-680 (Step 8): any refused push other than exit 81 goes to the Failure Path. No step formats the docs that .bkit/core/prompts/bkit-ship-update-docs.md edited, so a padded table row can still end the run.","remediation":"Run the repo's table formatter on the edited docs before the commit in .bkit/core/workflows/bkit-ship.md Step 8."}
+{"schema":3,"ts":1798586728181,"firstTs":1798550778799,"updates":2,"kind":"failure","key":"shared-git-tag-delete","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".agents/rules.md",".bkit/core/hooks/guardrails-tiers.js",".bkit/core/.agents/rules.md","#1408"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"No rule or guard stops a helper from deleting a local git tag, which every worktree of the clone shares","description":"Nothing stops it. .agents/rules.md:110 (Destructive git) does not name tags; searches for \"git tag\" and \"tag -d\" found nothing in the rules, prompts or .bkit/core/.bkit docs, and .bkit/core/hooks/guardrails-tiers.js:221 covers only pushing a release tag.","remediation":"Name local tag and branch deletion in the Destructive git rule (.bkit/core/.agents/rules.md): test a tagless clone in a scratch clone."}
+{"schema":3,"ts":1798586728182,"firstTs":1798550778802,"updates":2,"kind":"failure","key":"accepted-task-still-audited","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/workflows/bkit-build.md","#1413"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"tests green lists the TEST FIRST tests of an accepted, unfixable challenge task as unproven, so each such task asks the owner twice","description":".bkit/core/engine/commands/workflow/tests.ts:4067-4119 audits every TEST FIRST test and never checks whether the task was accepted; .bkit/core/workflows/bkit-build.md:325-327 only ticks an accepted challenge task and writes no TEST EXCEPTION. The owner is still asked again at Step 15. #1299 fixed only the follow-up gap after a TEST EXCEPTION.","remediation":"In `tests green` (.bkit/core/engine/commands/workflow/tests.ts:4067) skip the tests of tasks a decision file records as accepted."}
+{"schema":3,"ts":1798586728183,"firstTs":1798550778804,"updates":2,"kind":"failure","key":"outside-finding-no-route","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/challenge.ts",".bkit/core/workflows/bkit-build.md",".claude/commands/manage.md","#1415"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"a review finding from outside the build's own reviewers has no route into the build workflow","description":"Only the two challenge reports enter .bkit/core/engine/commands/workflow/challenge.ts:754, and Decision Pause fix tasks come only from the build's own questions. Neither .bkit/core/workflows/bkit-build.md nor .claude/commands/manage.md has a step that turns a finding from the orchestrator, manager or an outside reviewer into a fix task; it still has to be slipped into a reviewer's context by hand.","remediation":"Let challenge merge take an extra findings file (for example --extra) in .bkit/core/engine/commands/workflow/challenge.ts, and name it in bkit-build.md Step 11."}
+{"schema":3,"ts":1798586728184,"firstTs":1798550778806,"updates":2,"kind":"failure","key":"currency-duplicate-hunks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/tasks.ts","#1401"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"bkit tasks currency prints a shared file's full diff again under every task, which can stall the plan-current helper","description":".bkit/core/engine/commands/workflow/tasks.ts:1008-1016 still prints the full diff of every matched path under each task, so a file shared by many tasks is repeated for each one.","remediation":"Print each changed file's diff once in .bkit/core/engine/commands/workflow/tasks.ts and have the tasks refer to it by path."}
+{"schema":3,"ts":1798586728185,"firstTs":1798550778807,"updates":2,"kind":"failure","key":"cross-group-test-dependency","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/prompts/bkit-plan-review-1.md",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/workflows/bkit-build.md","#1316"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A build has no route for a red test that only a later task group can clear","description":"The plan reviewer is told to flag this (.bkit/core/prompts/bkit-plan-review-1.md:90, since 1 November, before this row), but it was missed. `tests plan-check` (.bkit/core/engine/commands/workflow/tests.ts:1421) has no such check, and .bkit/core/workflows/bkit-build.md:916-925 has no route for a red that only a later group clears.","remediation":"Give a red gate whose failing test a later group's task names a recorded route in .bkit/core/workflows/bkit-build.md:916, instead of a fix round."}
+{"schema":3,"ts":1798586728186,"firstTs":1797723457204,"updates":4,"kind":"failure","key":"plan-check-accepts-unmatchable-suite-separator","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["985","985-install-settings-merge",".bkit/core/engine/commands/workflow/tests.ts:1546","433d5c316","#1162 — Test-first: report when it is off and close the n/a and Done-when gaps","https://github.com/cbartens/bkit/issues/1162","#1162"],"category":"workflow","severity":"MEDIUM","status":"TRIAGED","summary":"tests plan-check accepts TEST FIRST names that use '›' as the suite separator, which tests red can never match.","description":"tests red matches a planned test to the written test by splitting the name on ' > ' only (lastSegment / sameTestName in .bkit/core/engine/commands/workflow/tests.ts). A plan whose TEST FIRST lines write 'suite › test' passes tests plan-check with 0 problems, but tests red then reports every such test as 'missing' (did not run) even though the test exists and fails as planned. Seen on the 985 rebuild (2026-12-19): all 22 planned tests came back missing; fixed by swapping the separator in the plan (433d5c316). The workflow's own route (re-dispatch the tests writer) cannot fix it, because the tests are already written. Belongs in the scope of #1162 (Test-first: report when it is off and close the n/a and Done-when gaps); the addition was proposed on that issue on 2026-12-21: Make plan-check also refuse TEST FIRST names that use `›` as the suite separator. Basis: Outcome: \"`bkit tests plan-check` refuses anything else\" for TEST FIRST / n/a entries."}
+{"schema":3,"ts":1798586728187,"firstTs":1798550778809,"updates":2,"kind":"failure","key":"skill-install-bar-unchecked","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/prompts/bkit-build-install-skills.md",".bkit/core/workflows/bkit-build.md","#1408"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"The build's install-skills step can install a skill from an unverified personal repo, and nothing checks it","description":"The bar is prompt text only: .bkit/core/prompts/bkit-build-install-skills.md step 6 says never to accept an unverified personal repo, and the agent ignored it. The finish step (.bkit/core/workflows/bkit-build.md:732) checks the report file, not skills-lock.json, and there is no route to undo a bad install.","remediation":"Have `steps finish` for build-install-skills compare skills-lock.json with the step's start: refuse a new source outside the approved list and any change to existing entries."}
+{"schema":3,"ts":1798586728188,"firstTs":1798550778811,"updates":2,"kind":"failure","key":"approved-settings-edit-blocked","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/steps.ts",".bkit/core/workflows/bkit-build.md",".bkit/core/engine/commands/workflow/tests.ts","#1414"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A plan task with an owner-approved bkit.workflows edit in package.json cannot be committed by the build: steps finish exits 13 (EXIT_WORKFLOWS_CHANGED) and the workflow has no route for it","description":".bkit/core/engine/commands/workflow/steps.ts:2718-2730 refuses any step commit that changes bkit.workflows in package.json (exit 13), with no exception for an owner-approved plan task. .bkit/core/workflows/bkit-build.md never mentions exit 13, and tests plan-check does not warn about such a task, so the build finds out only at commit time.","remediation":"Have tests plan-check (.bkit/core/engine/commands/workflow/tests.ts) refuse a task that edits bkit.workflows, naming the way to make that edit, and route exit 13 in bkit-build.md."}
+{"schema":3,"ts":1798586728189,"firstTs":1798550778814,"updates":2,"kind":"failure","key":"agent-decision-recorded-as-owner","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/ledgers/telemetry.ts","#1408"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A decision row that an orchestrator appends through a manual utility invocation is stored with `decided.by: owner`, and an agent then has no command to correct it","description":".bkit/core/engine/ledgers/telemetry.ts:936 (decidedByWriter) returns owner for any row that names no subagent, and :2022 enforces it. An orchestrator's own wording is therefore stored as the owner's decision, and the engine then refuses to let the agent correct it.","remediation":"Default to agent in decidedByWriter (.bkit/core/engine/ledgers/telemetry.ts), and record owner only when the owner's words are supplied."}
+{"schema":3,"ts":1798586728190,"firstTs":1798550778816,"updates":2,"kind":"failure","key":"gate-runs-tests-twice","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/templates/scripts/ci/bkit-gate-changed.mjs","scripts/gate/bkit-gate-changed.mjs","#1400"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"The changed-file gate runs every test file twice that both imports and names a changed file, because its `named` stage does not leave out what its `related` stage has just run","description":".bkit/templates/scripts/ci/bkit-gate-changed.mjs:527-541 builds the `named` list without leaving out files the `related` run just ran; scripts/gate/bkit-gate-changed.mjs:723-733 does the same.","remediation":"Take files a passing `related` run reported out of the `named` batch, in both copies. This changes a check, so the owner must approve it."}
+{"schema":3,"ts":1798586728191,"firstTs":1798550778817,"updates":2,"kind":"failure","key":"engine-friction-row-drops-reason","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/ledgers/journal.ts",".bkit/core/engine/commands/lib.ts","#1409"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"An unhandled engine error writes a friction row without the error text, so its cause cannot be found","description":"The original error cannot be recovered: .bkit/core/engine/ledgers/journal.ts:153 writes only \"threw an unhandled error\", and .bkit/core/engine/commands/lib.ts:887 passes no message to frictionRow. Open part is the missing reason; whether the underlying `bkit tests run` crash still exists is unknown.","remediation":"Pass the redacted first line of the error to frictionRow in .bkit/core/engine/commands/lib.ts and put it in the description (.bkit/core/engine/ledgers/journal.ts)."}
+{"schema":3,"ts":1798586728192,"firstTs":1798550778819,"updates":2,"kind":"failure","key":"ship-push-before-generate","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/workflows/bkit-ship.md",".bkit/core/engine/commands/workflow/branches.ts","#1005"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"Ship Step 2 push is blocked by the capability-register check once the branch has an open PR, before Step 4 can regenerate the register","description":".bkit/core/workflows/bkit-ship.md:320 - Step 2 pushes the reconciled branch, but the merge of dev and bkit:generate run only in Step 4. .bkit/core/engine/commands/workflow/branches.ts:2745 regenerates only when the remote feature branch had to be merged, so a stale register is still refused by the hook.","remediation":"branches.ts reconcileFeature: run bkit:generate and commit its output before returning, even when no merge was needed."}
+{"schema":3,"ts":1798586728193,"firstTs":1798550778820,"updates":2,"kind":"failure","key":"ship-close-cancelled-squash-ci","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/workflows/bkit-ship.md",".bkit/core/engine/commands/workflow/runs.ts","#1404"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"Ship Step 12 sends a squash-commit CI run that a job time limit cancelled to the Failure Path, with no route to re-run it","description":".bkit/core/workflows/bkit-ship.md Step 12 sub-step 1 (:938-952) sends exit 12 to the Failure Path with /bkit-debug and every other code to the plain Failure Path. .bkit/core/engine/commands/workflow/runs.ts:1581-1595 only tells a cancelled capstone from a failed one, so a run whose job was cancelled by a time limit looks like red code. No re-run route.","remediation":"Have `runs gate` (.bkit/core/engine/commands/workflow/runs.ts) report cancelled or timed-out jobs separately, and add one re-run of the failed jobs in .bkit/core/workflows/bkit-ship.md Step 12."}
+{"schema":3,"ts":1798586728194,"firstTs":1798550778821,"updates":2,"kind":"failure","key":"code-prompt-blocked-without-direnv-probe","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/prompts/bkit-build-plan-tasks.md",".agents/rules.md","#1403"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"The build's code prompt logs BLOCKED for a missing secret without naming the direnv probe, so a set secret can read as missing","description":".bkit/core/prompts/bkit-build-plan-tasks.md:107 tells the agent to log BLOCKED for a missing secret without naming the direnv probe. The probe is in .agents/rules.md:140, but the prompt sends the agent only to the part of that file after bkit:end.","remediation":"bkit-build-plan-tasks.md: add the \"Check secrets first\" clause that bkit-design-spike.md:54 already carries."}
+{"schema":3,"ts":1798586728195,"firstTs":1798550778822,"updates":2,"kind":"failure","key":"ship-pr-merged-by-hand","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/runs.ts",".bkit/core/workflows/bkit-ship.md","#1005"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A ship run whose pull request the owner squash-merged by hand while the run waited at the merge gate has no route to Step 11: the gate answers stale base (exit 19) and routes to Step 3, whose push would recreate the deleted feature branch.","description":".bkit/core/engine/commands/workflow/runs.ts:2680-2696: the ship gate checks the base before anything else and answers stale base; two searches (MERGED, mergeStateStatus) find no merged-PR check in runs.ts. The route returns to Step 3. On resume, .bkit/core/workflows/bkit-ship.md:305-322 pushes the branch before it looks for a merged PR, which would recreate a deleted branch.","remediation":"In .bkit/core/engine/commands/workflow/runs.ts gate, return an \"already merged\" result when the PR state is MERGED and route it to Step 11 in .bkit/core/workflows/bkit-ship.md; in Step 2 look for a merged PR before the push."}
+{"schema":3,"ts":1798586728196,"firstTs":1798550778825,"updates":2,"kind":"failure","key":"spike-code-reds-gates","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/prompts/bkit-design-spike.md",".bkit/templates/slop-scan.config.js","#1400"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"A design spike's probe code under docs/plans/**/spike/ is read by the slop and dead-code gates, which refuse the push","description":".bkit/core/prompts/bkit-design-spike.md:34 keeps probe code under the tracked logs folder, and .bkit/templates/slop-scan.config.json:2 does not ignore it. Design no longer pushes its branch, but the code still lands on dev, where dead-code and slop gates read it.","remediation":"slop-scan.config.json template: ignore docs/plans/**/spike/**, and say in templates.md to add the same to knip."}
+{"schema":3,"ts":1798586728197,"firstTs":1798550778828,"updates":2,"kind":"failure","key":"promote-picks-stale-draft","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/plan-versions.ts",".bkit/core/engine/commands/workflow/workflows.ts","#1407"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"Promote picks the highest-numbered plan draft in the folder, even when an older run left it","description":".bkit/core/engine/commands/workflow/plan-versions.ts:12 picks the highest version number in the folder, whichever run wrote it, and .bkit/core/engine/commands/workflow/workflows.ts:3309 uses that for promote. Current plan runs write only v1 and v2, so it bites when an older bkit left a v3 or v4 plan draft. Only build runs move earlier files away (.bkit/core/engine/commands/workflow/workflows.ts:2473).","remediation":"Move an earlier run's plan and design drafts aside when a new run starts, in .bkit/core/engine/commands/workflow/workflows.ts, as it does for build files."}
+{"schema":3,"ts":1798586728198,"firstTs":1798550778829,"updates":2,"kind":"failure","key":"production-write-task-not-routed","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/docs/templates/bkit-plan.md",".bkit/core/prompts/bkit-build-plan-tasks.md","#1414"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A plan task that writes to production reaches the build without the owner being asked","description":"A task that writes to production still reaches the build without the owner being asked. The plan template has a line only for sensitive files (.bkit/core/docs/templates/bkit-plan.md:93), and .bkit/core/prompts/bkit-build-plan-tasks.md:83 forbids a production data write without approval but gives it no `BLOCKED` route like the one for sensitive files at :106.","remediation":"Have bkit-plan-generate list each production write next to `Sensitive-file changes` in the plan template, so the owner approves it at the plan review."}
+{"schema":3,"ts":1798586728199,"firstTs":1797732812178,"updates":2,"kind":"failure","key":"takeover-test-never-required-red","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["1234-owner-answer-chat",".bkit/core/workflows/bkit-build.md:332",".bkit/core/engine/commands/workflow/tests.ts:2610","docs/plans/202612/logs/1234-owner-answer-chat/build-tests-red-3-1.md","#927"],"category":"testing","severity":"MEDIUM","status":"TRIAGED","summary":"A taken-over planned test can go green without ever being seen failing, and nobody is asked.","description":"The Decision Pause fix-task bullet in .bkit/core/workflows/bkit-build.md:332 says that when a fix changes an earlier planned test, the build takes it over and records it failing again. The engine does not require that: `bkit tests red` records the test as `taken-over`, and `bkit tests green` (.bkit/core/engine/commands/workflow/tests.ts:2610) prints it as 'changed hands and passes after the rewrite: not proven failing, and never a gap', with no unproven entry and no owner question. Example: build 1234-owner-answer-chat, Task 8 took over a Group 1 test in .bkit/core/engine/install/shell-permissions.test.ts. Group 3's tests red (build-tests-red-3-1.md) exited 0 with Red: 0 and state taken-over, because the Task 6 code it checks was already on the branch. Group 3's tests green reported Unproven: 0. The rewritten test was never observed failing."}
+{"schema":3,"ts":1798586728200,"firstTs":1798550778835,"updates":2,"kind":"failure","key":"summary-finding-unresolved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/summary-findings.ts","#1415"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"summary-findings.js ignores build-decision Fix task mappings on challenge overflow and ignores passing holistic verify after group takeover","description":".bkit/core/engine/commands/workflow/summary-findings.ts:35-41 (taskVerified) accepts only a passing verify of the task's own group and ignores a later whole-plan verify. Overflow findings still need a plan task with exactly matching title, severity and location (:455). Fixed findings are then reported as unresolved.","remediation":"Accept a later passing build-plan-verify-holistic in taskVerified, and use the decision file's Fix task mapping, in .bkit/core/engine/commands/workflow/summary-findings.ts."}
+{"schema":3,"ts":1798586728201,"firstTs":1798550906991,"updates":2,"kind":"failure","key":"debug-pass-with-no-tests-run","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md","https://github.com/cbartens/bkit/issues/980",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/workflows/bkit-debug.md","#980"],"category":"agentic","severity":"HIGH","status":"TRIAGED","summary":"A debug run reads exit 0 as PASS even when the gate ran no tests, so a failure can be reported as fixed","description":".bkit/core/engine/commands/workflow/tests.ts:3182 turns exit 0 into PASS with no count of tests that ran, and .bkit/core/workflows/bkit-debug.md:487 and :507 then route PASS to Step 10. .bkit/templates/.husky/pre-push:12 still recommends a changed-packages filter for the gate scripts, which can select nothing. #980 covers a debug run ending as PASS without a fix, but does not mention zero tests, so it is a partial home.","remediation":"Report how many tests ran in bkit tests run, and do not route a debug run to PASS on zero."}
+{"schema":3,"ts":1798586741685,"firstTs":1798550778837,"updates":2,"kind":"failure","key":"harvest-store-rewrite-not-atomic","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/harvest.md","scripts/harvest/ledgers.ts","#1411"],"category":"correctness","severity":"HIGH","status":"TRIAGED","summary":"The harvest rewrites its only copy of the store in place, so a crash mid-write can cut it short","description":"runHarvest writes harvest/friction.jsonl and harvest/stats.jsonl with a plain fs.writeFileSync before the fsync. Pruned rows exist nowhere else. The repo prune in the same file already uses a temp file and a rename. Read in source, not observed.","remediation":"Write the store to a temp file, fsync it, then rename it over the old one."}
+{"schema":3,"ts":1798586741689,"firstTs":1798550778838,"updates":2,"kind":"failure","key":"harvest-prune-ignores-ledger-lock","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/harvest.md","scripts/harvest/ledgers.ts","#1411"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"The harvest prunes a repo's ledger without the lock that bkit ledgers append holds, so a row added in that moment is lost","description":"pruneConsumerFile re-reads the ledger, filters it and renames a temp file over it. bkit ledgers append holds <file>.bkit-lock while it writes (.bkit/core/engine/ledgers/status.ts:1472). A row appended between the read and the rename is neither copied nor kept. Read in source, not observed.","remediation":"Hold the ledger's .bkit-lock around the read, the write and the rename."}
+{"schema":3,"ts":1798586741690,"firstTs":1798550778839,"updates":2,"kind":"failure","key":"harvest-count-only-totals-not-kept","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/harvest.md","scripts/harvest/bkit-harvest.mjs","#1411"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"The harvest prints the deferral and failure counts and then drops them, so no trend can be read","description":"logLedgers prints the count-only totals; harvest/stats.md has no line for them. Open since the audit of 2026-10-08.","remediation":"Write the per-repo counts into harvest/stats.md, or stop counting them."}
+{"schema":3,"ts":1798586741691,"firstTs":1798550778840,"updates":2,"kind":"failure","key":"harvest-run-with-two-logs-stored-on-every-scan","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/harvest.md","scripts/harvest/bkit-harvest.mjs","#1411"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A workflow run with two differing log copies is stored again on every harvest, and the report can show the older copy","description":"scanRuns (scripts/harvest/bkit-harvest.mjs:1771) compares each log copy with the newest stored row only, so two differing copies take turns. Five runs do this on 2026-12-29: 11 of 1,043 run rows are repeats and one run is stored 10 times.","remediation":"Compare with every stored version of the run, and prefer the copy with the most log rows."}
+{"schema":3,"ts":1798586741692,"firstTs":1798550906993,"updates":2,"kind":"failure","key":"no-worktree-run-refuses-to-start-on-dev","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/worktrees.ts","#1403"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"A design, plan or build run without worktrees refuses to start on dev and does not switch to the feature branch","description":".bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev.","remediation":"Switch to the feature branch first in worktrees setup, as it already does for ship."}
+{"schema":3,"ts":1798589620794,"firstTs":1798550778814,"updates":3,"kind":"failure","key":"agent-decision-recorded-as-owner","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/ledgers/telemetry.ts","#1417"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A decision row that an orchestrator appends through a manual utility invocation is stored with `decided.by: owner`, and an agent then has no command to correct it","description":".bkit/core/engine/ledgers/telemetry.ts:936 (decidedByWriter) returns owner for any row that names no subagent, and :2022 enforces it. An orchestrator's own wording is therefore stored as the owner's decision, and the engine then refuses to let the agent correct it.","remediation":"Default to agent in decidedByWriter (.bkit/core/engine/ledgers/telemetry.ts), and record owner only when the owner's words are supplied."}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index d51ad4aff..8b890e1cf 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -183,3 +183,4 @@
 {"schema":3,"ts":1798543908094,"firstTs":1798543908094,"updates":1,"kind":"knowledge","key":"codex-exec-cloud-stream-drops-while-task-runs-on","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365"],"status":"ACTIVE","summary":"codex exec --cloud can exit 1 with 'Cloud stream ended' after about five minutes while the cloud task goes on, so exit 1 does not mean that the task failed","rootCause":"The command line loses its connection to the cloud session; the session is not stopped.","remediation":"Run codex exec resume --cloud {thread} until it stops answering 'remote thread already has an active turn', and ask for the finished output. Do not start the work again."}
 {"schema":3,"ts":1798544252073,"firstTs":1798544252073,"updates":1,"kind":"knowledge","key":"cursor-cloud-agent-puts-its-own-node-and-gh-ahead-of-the-image","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".cursor/Dockerfile",".cursor/environment.json",".bkit/cloud.md"],"status":"ACTIVE","summary":"On a Cursor Cloud Agent, plain node is Cursor's own copy in /exec-daemon and not the version the Dockerfile installs in /usr/local/bin, and the Dockerfile's ENV PATH does not reach the agent","rootCause":"Cursor puts /exec-daemon ahead of /usr/local/bin in PATH. Agent shells search /home/ubuntu/.local/bin before it, because ~/.profile adds that folder. Hook commands start directly from Cursor's daemon and search /exec-daemon first. Cursor also replaces /usr/local/bin/gh with a link to its own gh.","remediation":"Link a tool that must win in agent shells into /home/ubuntu/.local/bin, as the last RUN of .cursor/Dockerfile does for node, npm and npx. Hook commands still run on Cursor's Node, so keep hook scripts working on that version. No environment variable names a Cursor cloud session, so the install command in .cursor/environment.json writes .bkit/.runtime-cursor for bkit runtime detect."}
 {"schema":3,"ts":1798546671605,"firstTs":1798546671605,"updates":1,"kind":"knowledge","key":"codex-cloud-runs-no-command-hooks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1397",".bkit/core/.bkit/cloud.md",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"A Codex Cloud session runs no command hooks, from the repo's .codex/hooks.json or from ~/.codex/hooks.json, so bkit's agent guards do not run there","description":"Tried live with the home file written in a running session, and with the file already in a published environment before a new session. In both, git config --get core.hooksPath was not refused and a marker hook wrote nothing. The hooks were not marked as trusted, and --dangerously-bypass-hook-trust is refused with --cloud.","remediation":"Review every change from a Codex Cloud session as unguarded. The Git pre-push hook does run there."}
+{"schema":3,"ts":1798553665564,"firstTs":1798553665564,"updates":1,"kind":"knowledge","key":"permission-tests-fail-when-the-test-run-is-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/lib.test.ts",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"summary":"Tests that lock a file with chmod fail in a root container unless the test run drops root's file-permission override","description":"On a Linux cloud machine whose session runs as uid 0, 20 unit tests and one bats case that expect a permission error fail whatever the change is.","rootCause":"Root holds CAP_DAC_OVERRIDE and CAP_DAC_READ_SEARCH, so file modes do not stop it.","remediation":"Prefix vitest and `bkit tests` commands with `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Never prefix a git command, because the guard does not look behind it.","status":"ACTIVE"}
diff --git a/docs/observability.md b/docs/observability.md
index 156f65fab..2db347d94 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -376,7 +376,7 @@ The Close Workflow adds two more rows, both transport-agnostic: `transport-fallb
 
 Every phase workflow header (`bkit-{design,plan,build,debug,ship}.md`) carries an additive **gh→MCP fallback** rule (Flow 6): when a gh command on the PR / CI / merge surface is unavailable (`runtimeGithubCli=false` on the `runtime-resolved` row) or a `bkit` command exits 80, the agent uses the mapped MCP tool instead (`actions_list` / `actions_get` / `get_job_logs` / `download_workflow_run_artifact` require the `actions` MCP toolset, C1) — bounded to max 1 transition per run, recorded via `bkit prs transport-row --kind=fallback`, success-asserted by an independent re-read, with empty / zero MCP reads treated as INCONCLUSIVE (never authoritative absence) per D12. Trackers stay on MCP always (§6i), because the rule covers only the gh-covered surface.
 
-`/bkit-debug`'s `context-fetch` narration (Step "Fetch Context") distinguishes `CHECKED` / `SELF-SKIPPED` / `NOT CONFIGURED` per block, every attempt — a self-skip `exit 0` is never read as "no errors"; it is logged as unavailable, not clean. A self-skip `exit 0` comes from missing CLI / token, or a host blocked by the cloud Trusted-egress allowlist (`.agents/context.md` § Allowed domains). The same rule covers every context, so an absent CI or e2e artifact is "we did not look", never "CI was green": context coverage is narrated before any fetch runs (`bkit context list-blocks`) and persisted as `contextsConfigured` on the `context-fetch` status row (`bkit context finalise`), and `bkit-debug-failure-diagnose` is required to separate NOT CONFIGURED / self-skipped / actually-checked before drawing a conclusion. `context-fetch-context-missing` advises when an enabled consumer section covers only some contexts. Every machine-generated evidence artifact (`context-{ci,diff,e2e,runtime,web}-*`, `context-tests-local-*`, build's `build-group-gate-*`, plan's `related-deferrals.md` / `related-failures.md`) passes through `bkit context clamp` — capped in shell, footered when it truncates, and recorded as `clamped` on the step's `step-done` row with original and kept sizes; a `context-fetch` row also totals those records per context as `clampSummary` (artifacts, fetched → kept lines / bytes, table vs raw) (row shape + profile table → `.bkit/workflows.md` § Context artifact clamping). The tracker sweep artifacts (`related-issues.md`, `context-related-*`) are uncapped by decision. The narration half carries no automated assertion — verified manually (run `/bkit-debug` in a `RUNTIME_WORKTREES=false` runtime, confirm the loud narration) per the honest limit D3.
+`/bkit-debug`'s `context-fetch` narration (Step "Fetch Context") distinguishes `CHECKED` / `SELF-SKIPPED` / `NOT CONFIGURED` per block, every attempt — a self-skip `exit 0` is never read as "no errors"; it is logged as unavailable, not clean. A self-skip `exit 0` comes from a missing CLI / token or an unreachable host. The same rule covers every context, so an absent CI or e2e artifact is "we did not look", never "CI was green": context coverage is narrated before any fetch runs (`bkit context list-blocks`) and persisted as `contextsConfigured` on the `context-fetch` status row (`bkit context finalise`), and `bkit-debug-failure-diagnose` is required to separate NOT CONFIGURED / self-skipped / actually-checked before drawing a conclusion. `context-fetch-context-missing` advises when an enabled consumer section covers only some contexts. Every machine-generated evidence artifact (`context-{ci,diff,e2e,runtime,web}-*`, `context-tests-local-*`, build's `build-group-gate-*`, plan's `related-deferrals.md` / `related-failures.md`) passes through `bkit context clamp` — capped in shell, footered when it truncates, and recorded as `clamped` on the step's `step-done` row with original and kept sizes; a `context-fetch` row also totals those records per context as `clampSummary` (artifacts, fetched → kept lines / bytes, table vs raw) (row shape + profile table → `.bkit/workflows.md` § Context artifact clamping). The tracker sweep artifacts (`related-issues.md`, `context-related-*`) are uncapped by decision. The narration half carries no automated assertion — verified manually (run `/bkit-debug` in a `RUNTIME_WORKTREES=false` runtime, confirm the loud narration) per the honest limit D3.
 
 ## Harvest — every repo, every chat (bkit repo only)
 
@@ -432,7 +432,7 @@ pnpm harvest --rescan    # after a change to how the scan counts: re-read every
   - `ending`: last end row (a close after it writes its own). `close-failed` = work done, close failed (CI never started, or a failed row), until a later close starts CI → `done`. No end row → `decision-pause` (`build-decision-*.md` `Status: OPEN`), else `stopped`. `held` = the last `workflow-done` row says `ending: held`, which marks a local build that published nothing. That row and the `outcome` row also carry `publish: false`. `ci` = each close's CI dispatch.
   - Active minutes: chat spans (main + subagents) split at gaps over 5 min; a run's = overlap with the spans of counted chats naming its issue (command or summary), excluding recorded `ownerWait` pauses and keeping recorded `tests` and `lockWait` intervals immune to 5-minute idle gaps; per step too.
   - Steps: count, total minutes (since the previous status row; `session` / `owner-pause` / `owner-answer` / `test-span` rows skipped), active minutes; `steps.total` beside `steps.byStep`.
-  - Owner waits (`owner`): each stop from an `owner-pause` row to the next `owner-answer`, with its reason; open stops marked; minutes since the same log's previous run.
+  - Owner waits (`owner`): each stop from an `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first, with its reason; open stops marked; minutes since the same log's previous run.
   - Lines (build, debug): git first → last `run.parentShas`, first-parent, cut at merges (dev syncs out); `lines.total` beside code / tests / docs; `docs/plans/**` and jsonl ledgers out.
   - Build: verify rounds (verdict, failures, test-order gaps in the `` `kind` `` and older `` `kind` xN `` formats), gaps-remediate strategy, holistic verdict, challenge findings by severity (the tasks `bkit challenge merge` appended, plus its LOW deferral rows), the challenge size gate (small skips challenge-1; `bkit stats` counts runs by size), task reds. An earlier build's report counts only if written before the next build started, else `null`.
   - Plan: `plan.total` (tasks, kb) beside `plan.groups`, each with per-task tests and test files (from `TEST FIRST`; `null` without it), read between the plan's `bkit:group` / `bkit:task` markers. Old-format runs: `plan.subPlans` (`null` before `Test first`), complexity check verdict and tasks checked. Report: groups, tasks without tests, median / p90 / max, tasks per count, an old-format check's `Session Fit Estimate` quoted from the local file (never stored).
diff --git a/docs/roadmap.md b/docs/roadmap.md
index 72eaadd26..1005afadb 100644
--- a/docs/roadmap.md
+++ b/docs/roadmap.md
@@ -23,7 +23,7 @@ Apply [#1080 — How to organise work in the tracker](https://github.com/cbarten
 
 ## bkit
 
-_(refreshed 2026-12-29T22:41:21Z)_
+_(refreshed 2026-12-29T23:36:46Z)_
 
 ### Design
 
@@ -139,6 +139,7 @@ _(refreshed 2026-12-29T22:41:21Z)_
 | 1308-serena-lookups-fail | Feature 1308-serena-lookups-fail reached BUILT after build close. | 1798451933015 |
 | 1314-count-plan-fix | Feature 1314-count-plan-fix reached BUILT after build close. | 1798353768931 |
 | 1318-protect-github-token | Feature 1318-protect-github-token reached BUILT after build close. | 1798584081652 |
+| 1320-set-node-floor | Feature 1320-set-node-floor reached BUILT after build close. | 1798587406293 |
 | 1358-record-owner-answers | Feature 1358-record-owner-answers reached BUILT after build close. | 1798382458670 |
 | 1360-manager-approve-edits | Feature 1360-manager-approve-edits reached BUILT after build close. | 1798470965147 |
 | 1370-managed-run-history | Feature 1370-managed-run-history reached BUILT after build close. | 1798458260092 |
diff --git a/docs/security.md b/docs/security.md
index 5e23bf489..e58760317 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -188,15 +188,17 @@ App / stack credentials do not belong here — runtime keys and `/bkit-debug` ob
 
 Token scopes for GitHub, including Projects and Renovate authorship, are listed in `.bkit/.env.example`. Choose a fine-grained PAT for one owner. The operator guide covers classic tokens for cross-owner use. For Claude federation the repository variables `ANTHROPIC_FEDERATION_RULE_ID` and `ANTHROPIC_ORGANIZATION_ID` identify the rule and organization. GitHub issues short-lived OIDC credentials for eligible jobs. npm publication also uses OIDC. The package's publishing access requires two-factor authentication and disallows tokens.
 
-### Generated `bkit-cloud.md` files — hold live secrets
+### Generated cloud setup files — `.env.bkit-cloud` holds live secrets
 
-`bkit install` / `upgrade` generate `.claude/bkit-cloud.md` (Claude on the web), `.cursor/bkit-cloud.md` (Cursor Cloud Agents), `.codex/bkit-cloud.md` (Codex Cloud) and `.agents/plugins/bkit/bkit-cloud.md` (Antigravity Remote Agents) with the dashboard env / secret block resolved to real secret values. All four share one resolver (`.bkit/core/engine/install/cloud-env.ts`) and render the same block for every tracker. Rules:
+`bkit install` / `upgrade` generate `.claude/bkit-cloud.md` (Claude on the web), `.cursor/bkit-cloud.md` (Cursor Cloud Agents), `.codex/bkit-cloud.md` (Codex Cloud) and `.agents/plugins/bkit/bkit-cloud.md` (Antigravity Remote Agents). Each guide holds the steps, the scripts and key names, and no key value, so an agent can follow it. The real values are in `.env.bkit-cloud` in the same folder. All four share one resolver (`.bkit/core/engine/install/cloud-env.ts`) and hold the same keys for every tracker. Rules:
 
-- **Gitignored + `chmod 600`. NEVER commit.** Deliberately untracked — absent from WriteSet / manifest / `canonicalHashes` — so no `bkit check` drift or upgrade template walk (machine-local values expected to differ). `bkit uninstall` deletes them when the respective host is removed.
+- **Both files are gitignored + `chmod 600`. NEVER commit the keys file.** Deliberately untracked — absent from WriteSet / manifest / `canonicalHashes` — so no `bkit check` drift or upgrade template walk (machine-local values expected to differ). `bkit uninstall` deletes them when the respective host is removed.
+- **Keys file is private from its first byte:** bkit deletes the old file and creates a new one with mode 0600. bkit writes it only where git ignores it, and otherwise warns with the fix.
+- **The person pastes the keys:** bkit's guards treat any `.env.*` name as a secrets file and refuse an agent's first read of it. Each guide tells its agent to leave the keys file closed.
 - **Resolution follows consumer `.envrc`** — bkit reads sourced dotenv files, honours `unset` lines. No hardcoded stack-specific key list; knowledge stays in consumer `.envrc` (stack-agnostic shipped surface).
-- **Session-hijack keys always dropped** from the block: `ANTHROPIC_API_KEY`, `BKIT_ANTHROPIC_API_KEY`, `ANTHROPIC_AUTH_TOKEN`, because exporting them redirects the agent's own model calls to API-key billing vs subscription.
-- **Router-only keys always dropped** from the block: `BKIT_OPENAI_API_KEY`. Only the `codex` router job reads it, as a repo Actions secret; no cloud agent session needs it, and every session reads untrusted issue / PR text.
-- **Values that would paste wrong are left out and named in the Notes, never printed:** a value whose quote never closes, on every host, and a value over several lines (a private key), except on Claude, whose docs allow one in quotes.
+- **Session-hijack keys always dropped** from the keys file: `ANTHROPIC_API_KEY`, `BKIT_ANTHROPIC_API_KEY`, `ANTHROPIC_AUTH_TOKEN`, because exporting them redirects the agent's own model calls to API-key billing vs subscription.
+- **Router-only keys always dropped** from the keys file: `BKIT_OPENAI_API_KEY`. Only the `codex` router job reads it, as a repo Actions secret; no cloud agent session needs it, and every session reads untrusted issue / PR text.
+- **Values that would paste wrong are left out of the keys file and named in the guide's Notes, never printed:** a value whose quote never closes, on every host, and a value over several lines (a private key), except on Claude, whose docs allow one in quotes.
 - Empty-valued keys skipped; absent baseline tokens (`BKIT_GH_TOKEN`) → placeholder, never fabricated.
 - **Codex secret type:** the `.codex/bkit-cloud.md` doc directs every token to **Environment variables**; **HTTP secrets** (placeholder in-process, real value substituted by the proxy for allowed domains) are optional hardening for HTTP-only tokens and break any token a program reads directly (`gh auth login --with-token`).
 - **Cursor secret type:** the `.cursor/bkit-cloud.md` doc directs you to add each as a **Runtime Secret** (loaded as an env var but redacted from the agent's transcript) to the environment in the Cloud Agents dashboard, so tools read the value while the agent transcript never sees it.
@@ -249,7 +251,7 @@ Run `npm audit signatures` in a directory with the package installed (`node_modu
 
 Everything committed is public, including history. NEVER commit:
 
-- Secrets: `.bkit/.env`, `.claude/bkit-cloud.md`, `.cursor/bkit-cloud.md`, `.codex/bkit-cloud.md`, `.agents/plugins/bkit/bkit-cloud.md`, any token or key (§ Secrets).
+- Secrets: `.bkit/.env`, `.claude/.env.bkit-cloud`, `.cursor/.env.bkit-cloud`, `.codex/.env.bkit-cloud`, `.agents/plugins/bkit/.env.bkit-cloud`, any token or key (§ Secrets).
 - Consumer names or consumer data (`harvest/`).
 
 Everything else can be public.
diff --git a/docs/setup.md b/docs/setup.md
index 430934328..f12617e84 100644
--- a/docs/setup.md
+++ b/docs/setup.md
@@ -19,7 +19,7 @@
 | Tool | Needed for | Version from |
 | --- | --- | --- |
 | Git | Clone the repository, install hooks and create worktrees. | [.bkit/README.md](../.bkit/README.md#required-tools) gives the worktree minimum. |
-| Node.js | Build and run the CLI. | [.nvmrc](../.nvmrc) selects the development major. [package.json](../package.json) declares the supported range in `engines.node`. |
+| Node.js | Build and run the CLI. | [.nvmrc](../.nvmrc) pins the development version. [package.json](../package.json) declares the supported range in `engines.node`. |
 | pnpm | Install dependencies and run package scripts. With Corepack, run `corepack enable` once on the machine. | `packageManager` in [package.json](../package.json) pins the version. |
 | Vale | Check Markdown prose. Install the binary before syncing styles. | `VALE_VERSION` in [the CI workflow](../.github/workflows/bkit-ci.yml) pins the CI release. |
 | GitHub CLI and jq | Run tracker and pull request workflows. Sign in with `gh auth login` for interactive GitHub commands. | [The operator guide](../.bkit/README.md#required-tools) calls for current versions. |
diff --git a/docs/testing.md b/docs/testing.md
index da420c425..5f38fdbbc 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -850,15 +850,13 @@ Validated-head carry-forward = Tier 1: `commands/workflow/runs.test.ts` (`--vali
 
 `tests/shell/bkit-cloud-bootstrap-preflight.bats` isolates the gh-preflight block inside `.claude/hooks/bkit-cloud-bootstrap.sh` (a tmp git `CLAUDE_PROJECT_DIR` with no `pnpm-lock.yaml`/`.vale.ini`/`.agents/context.md` self-skips the rest of the hook; its `node_modules/.bin/bkit` shims the built `dist/cli.js`, which the hook's `bkit runtime detect` probe and `bkit context list-blocks` provisioning call) — covers: the loud skip without bkit; provision recipes from below `bkit:end` only; sanctioned `GH_TOKEN`/`GITHUB_TOKEN` env preferred over `gh auth login --with-token`; `RUNTIME_GITHUBCLI` recorded loudly every run; the dual-lane WARNING (non-blocking, because SessionStart hooks cannot hard-stop a session) firing only when `BKIT_GH_TOKEN`/`GH_TOKEN`/`GITHUB_TOKEN` are ALL unset.
 
-The same file's `fingerprint:` cases cover the allowlist-fingerprint compare: a warning with the refresh steps when `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` is unset; a warning naming both fingerprints when they differ; a match reported as operator-asserted with the deployed allowlist unverified; a warning when `.bkit/allowlist.json` has no fingerprint or `jq` is absent; a value that is not 8 hex characters rejected without being echoed; invalid `.bkit/allowlist.json` JSON. Every case warns and continues (exit 0).
-
 `BKIT_CLOUD_BOOTSTRAP_SH` overrides the template-relative default script path.
 
 <!-- prettier-ignore -->
 | File | Tier | Scope |
 | --- | --- | --- |
 | `commands/workflow/runtime.test.ts` | Unit (fake `gh` on `PATH`) | `runtime`/capability table mapping incl. `UNKNOWN` + `CLOUD_CURSOR` (marker written by the Cursor template's `install` command, and read from the main checkout inside a worktree), `runtimeHeadless` per runtime and re-derived by `assert`; explicit-falsy vs unset; `gh` probe and exit 127; `worktreePath` mint-vs-adopt; `runtime row` round-trip and NDJSON append; `runtime assert` exits |
-| `tests/shell/bkit-cloud-bootstrap-preflight.bats` | Shell (cross-process, fake `gh`, built `bkit`) | `GH_TOKEN`/`GITHUB_TOKEN` precedence over `--with-token`; loud `RUNTIME_GITHUBCLI` record; non-blocking dual-lane WARNING gating; loud skip without bkit; provision recipes via `bkit context provision`, a failed one on stdout and in `.bkit/.unavailable`; the allowlist fingerprint compare (unset, malformed, mismatched, unavailable, match), every warning also on stdout with stderr discarded, and a malformed value never printed |
+| `tests/shell/bkit-cloud-bootstrap-preflight.bats` | Shell (cross-process, fake `gh`, built `bkit`) | `GH_TOKEN`/`GITHUB_TOKEN` precedence over `--with-token`; loud `RUNTIME_GITHUBCLI` record; non-blocking dual-lane WARNING gating; loud skip without bkit; provision recipes via `bkit context provision`, a failed one on stdout and in `.bkit/.unavailable` |
 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | Unit | `.mcp.json`/template `X-MCP-Toolsets` include `actions`; live == real `buildMcpJson("github")` render of the template; tracker-filtered Claude and Cursor renders; `providers.md` § MCP config asymmetry — GitHub tracker token-exposure guards; live `.codex/config.toml`, `.opencode/opencode.json` (2-space expanded JSON and `/bin/bash -c` Serena lookup), `.cursor/mcp.json` against `bkit-serena.cursor.json`, the `.agents/plugins/bkit-serena/` Antigravity plugin and shipped `scripts/serena/bkit-serena.*` snippets round-tripping through `listMcpServers`, `listAntigravityGlobalMcpServers`, `missingMcpHosts` and `codexUnapprovedMcpServers` with zero missing or unapproved hosts |
 | `.bkit/core/engine/audits/templates/template-no-userpath.test.ts` | Unit | No leaked `/Users/<name>`\|`/home/<name>` absolute path in the shipped plan and audit templates or their repo copies. bkit's own `bkit:gate:min` runs it, because a min push can edit an audit template's `Project Instructions` section. |
 | `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` | Unit | Every runtime capability key a workflow acts on (`runtimeWorktrees` / `runtimeGithubCli` / `runtimeHeadless`; `runtimeDevPushes` is read by `bkit branches land`, not prose) has >=1 reader in `.bkit/core/workflows/`; `CAN_SLEEP` absent; one identical `gh MCP fallback` header line whose `transport-row` passes `--file`; no raw call-site CI-wait `sleep` — presence, not behaviour |
@@ -941,7 +939,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/install/write.test.ts` (`mergeManagedJson`) | Unit | List merge in a drifted managed JSON file: plain-value lists keep the template's entries in template order then consumer-only entries; hook-group lists replace a consumer group that holds a hook `command` the template group holds and keep every other consumer group; a consumer hook inside a bkit group survives; a second merge is a no-op; `pruneMovedBkitHooks` strips moved `bkit-*` entries from old events before `deepContains` and during merge while preserving sibling consumer hooks. Retired Antigravity hook drivers (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`) replace unedited stale `bkit-gateguard.cjs`, `bkit-guardrails.cjs`, `bkit-readguard.cjs` and `bkit-rules.cjs` drivers and warn on edited copies. Retired settings entries (`RETIRED_SETTINGS_ENTRIES`): the exact entry is removed with the person's entries untouched; a look-alike is kept and reported once against the closest retired entry, warned about only without an advisory list, and the warning never calls it an edited copy; a contained template writes the pruned document in the file's own order; a real run prints each removed entry once, even when the file holds it twice, then the personal and the team route to keep it once per file, worded as a grant bkit would remove on a dry run, and a grant a derived wildcard covers is named as covered by it (would be covered, on a dry run) with no route; a dry run with an advisory list pushes one advisory to run `bkit upgrade`; every list entry has a `docs/migrations.md` row naming its source tags, and no list value is in the shipped `.bkit/shared/.claude/settings.json` at its path; a deny rule named by an injected retired list is not removed and throws (`does not remove a deny rule named by an injected retired list`). OpenCode map-key rows: a retired key with the retired value is removed, a key holding an object or another value is kept (an `edited` finding for a string value), a member or key the rendered template ships is skipped, and an injected map-key or non-bkit hook-command row throws. Hook-command rows (an injected `hook: true` row): the command is stripped from its group beside the person's hook, an emptied group is dropped, a command the template still runs under that event stays, and the report names it by event with no grant-keeping advice. A second file's entries, or a moved `bkit-*` hook, join the one `retired-settings-entry` advisory, and a real run names a moved hook with its old and new events. In `writeTier2JsonContained — retired settings entries`, `a moved bkit hook command holding a line break is named on one line in the advisory and the removed line` and `a consumer hooks event key holding a line break is named on one line in the advisory and the removed line` cover a person's hook command or `hooks` event key holding a line break, and `a moved bkit hook command holding a Unicode line separator is named on one line in the advisory and the removed line` covers U+2028, U+2029 and the C1 control codes (U+0080 to U+009F). |
 | `.bkit/core/engine/install/modules/claude.integration.test.ts` (retired settings entries) | Integration | A dry run over a `.claude/settings.json` holding a retired grant records the file as drift and pushes one `retired-settings-entry` advisory naming it; a clean file records neither; a look-alike gets no advisory; an exact retired tool grant a person added is removed while the derived allow equal to a retired value keeps its place in the list and is not reported as removed; a retired value the `mcp-servers` block derives is kept and records no drift on the next dry run (`keeps a retired value the mcp-servers block derives and records no drift on the next dry run`). |
 | `.bkit/core/engine/commands/install/upgrade.test.ts` and `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | Unit and Integration | Diff engine, drift detection, `--auto-apply` semantics. Managed-version marker guard: every non-JSON, non-template file a real full install writes carries the marker and equals `listStampedFiles`; a version bump restamps every marker with no conflict and `bkit check` is then clean. A 5.1.0 Antigravity `hooks.json` (fixture `tests/fixtures/antigravity-5.1.0/hooks.json`) upgrades onto the shipped matchers (guardrails on `view_file\|read_file\|run_command`), retires stale Antigravity hook drivers (`bkit-readguard.cjs`, `bkit-rules.cjs`) and prunes moved `PreToolUse` `bkit-rules.cjs` registrations. The self-bump starts `PACKAGE_RUNNER` (stub on `PATH`) for `add -D` and the re-exec. Without `package.json`, `.git` or a bkit install, upgrade exits 1 before any write or bump; an install that lost `.bkit/version` still upgrades. An upgrade from a 5.2.4 `.bkit/lite.md` retires the managed block and keeps the consumer section. An upgrade over a settings file holding a retired grant removes it, keeps the person's entries and names each removed entry; over a contained settings file it removes the retired entry and keeps key and entry order; a dry run names each entry it would remove and leaves the file as it was. An install over a retired grant says it removed it. Two OpenCode providers name each retired key once on a dry run; five installed hosts (Claude, Cursor, Codex, Antigravity, OpenCode) give one `retired-settings-entry` advisory naming every file holding a retired entry, an upgrade removes and names each (the moved Antigravity hook included) and a second check is clean; an in-process upgrade strips a registered hook-command row, drops the emptied group and keeps the person's hook. A look-alike is printed once by one upgrade run, and never by `bkit check` (which exits 0), `bkit install` or `.bkit/advisories.md`. |
-| `.bkit/core/engine/install/network-allowlist.test.ts` | Unit | `writeNetworkAllowlist`: writes `.bkit/allowlist.json` from the egress registry plus consumer `allowed-domains`, records `fingerprint` (Claude list) and `widenedFingerprint` (Cursor and Codex list, moving when `allowed-domains` changes), idempotent, dry-run records the same writeset, regenerates a hand edit whole; removes a `.cursor/allowlist.json` only when `.bkit/version` records it. |
+| `.bkit/core/engine/install/network-allowlist.test.ts` | Unit | `writeNetworkAllowlist`: writes `.bkit/allowlist.json` from the egress registry plus consumer `allowed-domains`, holds `domains` only, idempotent, dry-run records the same writeset, regenerates a hand edit whole; removes a `.cursor/allowlist.json` only when `.bkit/version` records it. |
 | `.bkit/core/engine/install/template-notes.test.ts` | Unit | `migrateTemplateNotes`: removes bkit's old `<!-- Note: … -->` line above `<!-- bkit:start -->` in installed `docs/templates/bkit-*.md` only when its text matches one of the 7 shipped wordings, table-driven over the exact wordings from history, and the hash set must equal `RETIRED_TEMPLATE_NOTE_HASHES`. Also covers CRLF on the lines above the block only, a leading byte-order mark kept, and a file with CRLF throughout, two start markers, or the note below the block left unchanged. Keeps the consumer's own lines and own note silently; keeps an edited bkit note and prints one line naming the file, once across a dry run and a real run, with `…` only when the line is cut. Skips a symlinked template, leaves a migrated file and the consumer's own templates untouched, ignores a missing folder, idempotent, dry-run records the same writeset. |
 | `.bkit/core/engine/install/context-ci-workflow.test.ts` | Unit | `scopeCiRunLookups`: scopes the shipped `context=ci` and `context=e2e` CI-run lookups below `<!-- bkit:end -->` to the configured workflow file, keeps CR line endings, idempotent. Leaves a lookup inside the managed block, one that already names a workflow and a file without `bkit:end` unchanged; leaves an edited lookup, or every lookup when the workflow name is not a plain file name, and lists it as unscoped. |
 | `.bkit/core/engine/install/version-file.test.ts` (extended) | Unit | `.bkit/version` JSON parse (non-JSON reads as absent), `canonicalHashes` / `claudeAllowDerived` defaults, serialize round-trip, `mergeCanonicalHashes` (fresh entries overwrite; entries for paths no longer on disk and every `.agents/` entry are pruned and counted; ledger paths (`isSchemaLedger`) never hashed: existing pruned, fresh dropped). Both hash writers (install and upgrade) also re-record every rendered output from disk, and install adds a missing rendered entry even when it writes nothing else. The writers of the same merge are pinned in `install/modules/core.integration.test.ts` (a seeded stale entry is dropped by a core run) and `install/version-file.integration.test.ts` (a prune-only upgrade run is persisted; nothing is written when nothing changed). |
@@ -966,7 +964,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | Integration | The five hosts' guardrails hooks as install renders them: `composeAdvice` gives Codex, Cursor and Antigravity one advice text for deny, ask, secret, fetch and edit apart from the host name, and a long fetch command is cut inside the 2000-byte budget; the Claude hook prints a deny JSON and exits 0 for an `env -u FOO` force push and no deny for a quoted one; the OpenCode plugin, run in process on 1.x and 2.0 payloads, throws for that force push, returns for `git status` and returns when it errors, reads the v2 `path` and v1 `filePath` keys of a `read` (`.env` held once, `*.pem` denied), resolves the repo allowlist and a linked-worktree `workdir` when `process.cwd()` is outside the repo, holds a first `sed -i` of an agent-read file once with the shell-edit notice, the per-file checklist and the retry line, runs the identical retry, and acknowledges the checklist a fetch-plus-edit hold showed; one command table gets the same refuse-or-allow verdict on all five hosts, with ask on Cursor and Antigravity, a first-call hold and an identical-retry pass on Codex for every `git reset`, `git stash` and non-denied `git push`, and the Codex-only `bkit tests jump` deny; private-key shell commands: Codex denies each command that prints a key's content or sends it off the machine (`git show`, `dd`, `openssl` encoders, `@file` uploads, `scp` to a host, globs that can match a key) and does not deny one that uses, writes, edits in place or names a key file, Cursor and Antigravity ask on every command that names a key file (`id_ed25519`, `*.key` and key globs included), and Claude Code and OpenCode allow; `classifyShell`, loaded from the rendered Cursor block, gives `deny` for `codex` and `secret` for `cursor` and `antigravity` from the host argument alone; an argv-array command (`["bash", "-lc", "git push -f origin dev"]`) is refused on Claude, Codex and Antigravity and a quoted array element is not; every host hook runs `bkit decisions apply --by=owner` without a prompt while production verdicts stay unchanged. No test starts a host session. |
 | `.bkit/core/engine/install/modules/core.test.ts` (authoring pointers) | Unit | The shipped rules and every audit and plan template keep their authoring pointer in the editor note, apart from the filling-agent rules; no retired `lite.md` pointer remains. |
 | `.bkit/core/engine/install/modules/core.integration.test.ts` (shell advice) | Integration | Fresh install and upgrade of the shared hook behavior in a real temporary consumer: managed shell advice arrives, customised outer driver bytes and a custom Claude registration group are preserved, and `authoring.md` resolves locally. Upgrade from the shipped registrations (Claude, Cursor and Antigravity) is covered: the old shipped gateguard entries are replaced, not duplicated. |
-| `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | Integration | Claude and Cursor `bkit-preflight.sh` as generated (spawned under bash): the rules-read advisory on an IDE session and merged with the tracker guard result in the one session-start document on a cloud session, missing key / issue hard-stops in each host's output shape, Cursor background-agent `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` check against `.bkit/allowlist.json` `widenedFingerprint` (silent on match, warns once on unset/differing/malformed without blocking, skips when `widenedFingerprint` or `jq` is absent), the shared `preflight-tracker.sh` guard carried verbatim (GitHub, Linear by state category, Jira through `bkit issues fetch`, no-id sessions unguarded, a `GITHUB_ISSUE_ID` that is not digits stopped before any API call, an unknown `bkit.tracker.default` stopped naming the value and the valid names). |
+| `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | Integration | Claude and Cursor `bkit-preflight.sh` as generated (spawned under bash): the rules-read advisory on an IDE session and merged with the tracker guard result in the one session-start document on a cloud session, missing key / issue hard-stops in each host's output shape, a Cursor background agent with no tracker getting the advisory alone, the shared `preflight-tracker.sh` guard carried verbatim (GitHub, Linear by state category, Jira through `bkit issues fetch`, no-id sessions unguarded, a `GITHUB_ISSUE_ID` that is not digits stopped before any API call, an unknown `bkit.tracker.default` stopped naming the value and the valid names). |
 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | Integration | The real `bkit-cloud.yml` `context` job step bash, extracted from the template and run against a git fixture, a stubbed `gh` and recorded `bkit` replies: runner credential gate and agent selection, FID recovery, the gate outcomes (pass, label-absent, no-issue, waiting, unreadable reasons), an answered wait resuming the workflow that asked, and the dev-arm cap. |
 | `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` | Integration | The shipped `bkit-cloud.yml` and `bkit-ci.yml` templates: job shape, `BKIT_` secret names, step-scoped tracker keys, the codex and opencode jobs. |
 | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` (`.husky/pre-push PR conflict`) | Integration (real git repos, stub `gh`, both hook copies) | The PR conflict check: a conflicting base blocks before `bkit check` (also on a min push) and names the files; a clean merge, no open PR, a `dev` push, a fork PR with the same head name, a missing `gh`, a failed fetch, a shallow clone and a full `gh` page run the gates, warning where the answer is unknown; a union-ledger-only conflict blocks; a single-branch fetch refspec does not false-block; `BKIT_PR_CONFLICT_CHECK=false` skips the check with one line. |
diff --git a/package.json b/package.json
index 8a1faf725..db0f7999a 100644
--- a/package.json
+++ b/package.json
@@ -41,7 +41,7 @@
     "CHANGELOG.md"
   ],
   "engines": {
-    "node": ">=24"
+    "node": ">=24.22.0"
   },
   "packageManager": "pnpm@10.34.9",
   "repository": {
diff --git a/pnpm-workspace.yaml b/pnpm-workspace.yaml
index 990924c8d..ad1ed5b22 100644
--- a/pnpm-workspace.yaml
+++ b/pnpm-workspace.yaml
@@ -1,3 +1,4 @@
+engineStrict: true
 minimumReleaseAge: 10080
 trustPolicy: no-downgrade
 blockExoticSubdeps: true
diff --git a/scripts/harvest/bkit-harvest.mjs b/scripts/harvest/bkit-harvest.mjs
index f265e90a7..7a225d4d3 100644
--- a/scripts/harvest/bkit-harvest.mjs
+++ b/scripts/harvest/bkit-harvest.mjs
@@ -94,8 +94,9 @@
  *            time.totalMinutes only
  *   owner    waitBeforeMinutes (since the folder's previous run's last row; null for its first),
  *            total {stops, minutes}, stops [{minutes, open, reason}]: one stop per `owner-pause`
- *            up to the next `owner-answer`, a pause inside an open stop joining it; an open stop
- *            has null minutes
+ *            up to the next `owner-answer`, or to the next `decision-answer` by the owner or the
+ *            manager that is not an automatic re-run, whichever comes first; a pause inside an
+ *            open stop joins it; an open stop has null minutes
  *   usage    {total, main, agents}, each {turns, tokens}: the sum of the `usage.byRun` entries
  *            of the chats that worked on it; null when none did or one has no split
  *   lines    build and debug runs: total {added, deleted, changed, files}, code, tests, docs
@@ -1454,10 +1455,11 @@ const runSessions = (run) =>
   uniq(run.rows.filter((r) => r.type === "session" && r.session).map((r) => r.session));
 
 /**
- * The owner's waits in a run, from its `owner-pause` / `owner-answer` rows. A stop runs from a
- * pause to the next answer; a pause while a stop is open is the same stop. A stop still open
- * has `minutes: null`. `waitBeforeMinutes` = time since the folder's previous run's last row,
- * null for the folder's first run.
+ * The owner's waits in a run. A stop runs from an `owner-pause` row to the next `owner-answer`,
+ * or to the next `decision-answer` by the owner or the manager that is not an automatic re-run,
+ * whichever comes first; a pause while a stop is open is the same stop. A stop still open has
+ * `minutes: null`. `waitBeforeMinutes` = time since the folder's previous run's last row, null
+ * for the folder's first run.
  */
 export function ownerBlock(run, prev) {
   const failedAt = run.end?.type === "workflow-failed" ? msOf(run.end.at) : undefined;
@@ -3610,7 +3612,7 @@ export function renderReport(ledgerRows, names, now = Date.now(), logDirs = new
   out.push(
     "### Tokens and owner waits per run\n\n" +
       "The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). " +
-      "**Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.\n",
+      "**Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.\n",
   );
   const mOf = (u) => (u ? M(u.tokens.read) : "-");
   out.push(
diff --git a/scripts/harvest/bkit-harvest.test.mjs b/scripts/harvest/bkit-harvest.test.mjs
index 78ba4b858..fb2c1d0cc 100644
--- a/scripts/harvest/bkit-harvest.test.mjs
+++ b/scripts/harvest/bkit-harvest.test.mjs
@@ -3225,6 +3225,32 @@ await test("run row records owner waits and stops", () => {
   assert.deepEqual(w, [], "no roots, no windows");
 });
 
+await test("an owner stop ends at the decision-answer row", () => {
+  const dir = path.join(tmp, "owner-decision", "docs", "plans", "202610", "logs", "650-answer");
+  fs.mkdirSync(dir, { recursive: true });
+  const rows = [
+    status(0, "workflow-started", { workflow: "build" }),
+    status(2, "owner-pause", { workflow: "build", reason: "decision" }),
+    status(9, "decision-answer", {
+      workflow: "build",
+      file: "build-decision-1-1.md",
+      q: 1,
+      answer: "Accept",
+      by: "owner",
+    }),
+    step(20, "build", "build-decision"),
+    status(21, "workflow-done", { workflow: "build" }),
+  ];
+  fs.writeFileSync(path.join(dir, "status.jsonl"), rows.join(""));
+  const [build] = runRows(dir, { slug: "acme/widget", root: null }, []);
+  assert.deepEqual(build.owner, {
+    waitBeforeMinutes: null,
+    total: { stops: 1, minutes: 7 },
+    stops: [{ minutes: 7, open: false, reason: "decision" }],
+  });
+  assert.deepEqual(validateTotals(build), { ok: true });
+});
+
 await test("MARK_ROWS is the engine's", async () => {
   const timeSplit = await import("../../.bkit/core/engine/commands/workflow/time-split.ts");
   assert.equal(MARK_ROWS, timeSplit.MARK_ROWS);
diff --git a/scripts/harvest/fixtures/five-hosts-stats.md b/scripts/harvest/fixtures/five-hosts-stats.md
index ce646c8d6..74889d810 100644
--- a/scripts/harvest/fixtures/five-hosts-stats.md
+++ b/scripts/harvest/fixtures/five-hosts-stats.md
@@ -100,7 +100,7 @@ _none yet_
 
 ### Tokens and owner waits per run
 
-The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
+The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
 
 _none yet_
 
@@ -230,7 +230,7 @@ _none yet_
 
 ### Tokens and owner waits per run
 
-The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
+The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
 
 _none yet_
 
@@ -373,7 +373,7 @@ _none yet_
 
 ### Tokens and owner waits per run
 
-The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
+The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
 
 _none yet_
 
@@ -505,7 +505,7 @@ _none yet_
 
 ### Tokens and owner waits per run
 
-The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
+The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
 
 _none yet_
 
@@ -649,7 +649,7 @@ _none yet_
 
 ### Tokens and owner waits per run
 
-The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
+The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
 
 _none yet_
 
diff --git a/tests/shell/bkit-cloud-bootstrap-preflight.bats b/tests/shell/bkit-cloud-bootstrap-preflight.bats
index eff12a158..b3bdd6c1c 100644
--- a/tests/shell/bkit-cloud-bootstrap-preflight.bats
+++ b/tests/shell/bkit-cloud-bootstrap-preflight.bats
@@ -6,8 +6,7 @@
 # records RUNTIME_GITHUBCLI loudly (always, not just on failure); emits a loud
 # NON-BLOCKING dual-lane signal when neither gh nor the GitHub MCP server
 # (both keyed off BKIT_GH_TOKEN) can authenticate — never a hook hard-stop
-# (SessionStart hooks cannot block the session); compares
-# BKIT_CLOUD_ALLOWLIST_FINGERPRINT with .bkit/allowlist.json (the fingerprint block).
+# (SessionStart hooks cannot block the session).
 #
 # Run: bats tests/shell/bkit-cloud-bootstrap-preflight.bats
 # Requires: bats >= 1.0
@@ -61,18 +60,10 @@ EOF
   for tool in bash sh cat node jq git; do
     ln -s "$(command -v "$tool")" "$NO_GH_BIN/$tool"
   done
-
-  # A tools-only PATH with gh (the fake) but NO jq, built the same way, so the
-  # jq-absent case holds even on a host with /usr/bin/jq.
-  NO_JQ_BIN="$(mktemp -d)"
-  ln -s "$FAKE_BIN/gh" "$NO_JQ_BIN/gh"
-  for tool in bash sh cat node git; do
-    ln -s "$(command -v "$tool")" "$NO_JQ_BIN/$tool"
-  done
 }
 
 teardown() {
-  rm -rf "$FAKE_BIN" "$WORKDIR" "$NO_GH_BIN" "$NO_JQ_BIN"
+  rm -rf "$FAKE_BIN" "$WORKDIR" "$NO_GH_BIN"
 }
 
 run_bootstrap() {
@@ -225,109 +216,11 @@ EOF
   grep -qx "supabase-local: local Supabase unavailable: 3 GB free, needs 10 GB" "$WORKDIR/.bkit/.unavailable"
 }
 
-# --- allowlist fingerprint compare ---------------------------------------------
-# The hook compares BKIT_CLOUD_ALLOWLIST_FINGERPRINT (what the operator pasted into the
-# cloud environment) with the `fingerprint` in .bkit/allowlist.json. Every outcome warns
-# or reports and continues: a SessionStart hook never blocks the session.
-
-@test "fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset" {
-  mkdir -p "$WORKDIR/.bkit"
-  printf '{"domains":["example.com"],"fingerprint":"abcd1234"}\n' >"$WORKDIR/.bkit/allowlist.json"
-  run run_bootstrap env FAKE_GH_AUTH_OK=1
-  [ "$status" -eq 0 ]
-  [[ "$output" == *"WARNING"* ]]
-  [[ "$output" == *"BKIT_CLOUD_ALLOWLIST_FINGERPRINT"* ]]
-  [[ "$output" == *"abcd1234"* ]]
-}
-
-@test "fingerprint: warns naming both fingerprints when they differ, and continues" {
-  mkdir -p "$WORKDIR/.bkit"
-  printf '{"domains":["example.com"],"fingerprint":"abcd1234"}\n' >"$WORKDIR/.bkit/allowlist.json"
-  run run_bootstrap env FAKE_GH_AUTH_OK=1 BKIT_CLOUD_ALLOWLIST_FINGERPRINT=deadbeef
-  [ "$status" -eq 0 ]
-  [[ "$output" == *"WARNING"* ]]
-  [[ "$output" == *"abcd1234"* ]]
-  [[ "$output" == *"deadbeef"* ]]
-  [[ "$output" == *"gh-preflight: RUNTIME_GITHUBCLI=true"* ]]
-}
-
-@test "fingerprint: reports a match as operator-asserted with the deployed allowlist unverified" {
-  mkdir -p "$WORKDIR/.bkit"
-  printf '{"domains":["example.com"],"fingerprint":"abcd1234"}\n' >"$WORKDIR/.bkit/allowlist.json"
-  run run_bootstrap env FAKE_GH_AUTH_OK=1 BKIT_CLOUD_ALLOWLIST_FINGERPRINT=abcd1234
-  [ "$status" -eq 0 ]
-  [[ "$output" == *"operator-asserted"* ]]
-  [[ "$output" == *"unverified"* ]]
-}
-
-@test "fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent" {
+@test "says nothing about the network list" {
   mkdir -p "$WORKDIR/.bkit"
   printf '{"domains":["example.com"]}\n' >"$WORKDIR/.bkit/allowlist.json"
-  run run_bootstrap env FAKE_GH_AUTH_OK=1 BKIT_CLOUD_ALLOWLIST_FINGERPRINT=abcd1234
-  [ "$status" -eq 0 ]
-  [[ "$output" == *"WARNING"* ]]
-  [[ "$output" == *"expected fingerprint"* ]]
-  [[ "$output" == *"unavailable"* ]]
-
-  printf '{"domains":["example.com"],"fingerprint":"abcd1234"}\n' >"$WORKDIR/.bkit/allowlist.json"
-  # jq is genuinely absent from the PATH the hook runs with.
-  [ -z "$(PATH="$NO_JQ_BIN" command -v jq)" ]
-  run bash -c 'printf "" | env -i PATH="$1" CLAUDE_CODE_REMOTE=true CLAUDE_PROJECT_DIR="$2" FAKE_GH_AUTH_OK=1 BKIT_CLOUD_ALLOWLIST_FINGERPRINT=abcd1234 bash "$3"' _ "$NO_JQ_BIN" "$WORKDIR" "$BOOTSTRAP_SH"
-  [ "$status" -eq 0 ]
-  [[ "$output" == *"WARNING"* ]]
-  [[ "$output" == *"expected fingerprint"* ]]
-  [[ "$output" == *"unavailable"* ]]
-}
-
-@test "fingerprint: rejects a value that is not 8 hex characters without echoing it" {
-  mkdir -p "$WORKDIR/.bkit"
-  printf '{"domains":["example.com"],"fingerprint":"abcd1234"}\n' >"$WORKDIR/.bkit/allowlist.json"
-  run run_bootstrap env FAKE_GH_AUTH_OK=1 BKIT_CLOUD_ALLOWLIST_FINGERPRINT='not-hex-SECRET-value'
-  [ "$status" -eq 0 ]
-  [[ "$output" == *"not an 8-hex fingerprint"* ]]
-  [[ "$output" != *"not-hex-SECRET-value"* ]]
-}
-
-@test "fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON" {
-  mkdir -p "$WORKDIR/.bkit"
-  printf '{ this is not json\n' >"$WORKDIR/.bkit/allowlist.json"
-  run run_bootstrap env FAKE_GH_AUTH_OK=1 BKIT_CLOUD_ALLOWLIST_FINGERPRINT=abcd1234
-  [ "$status" -eq 0 ]
-  [[ "$output" == *"WARNING"* ]]
-  [[ "$output" == *"expected fingerprint"* ]]
-  [[ "$output" == *"unavailable"* ]]
-}
-
-@test "fingerprint: the stale-allowlist warning reaches the session context on stdout" {
-  mkdir -p "$WORKDIR/.bkit"
-  printf '{"domains":["example.com"],"fingerprint":"abcd1234"}\n' >"$WORKDIR/.bkit/allowlist.json"
-  # Only stdout reaches a cloud session's context, so discard stderr here.
-  run bash -c 'printf "" | env -i PATH="$1" CLAUDE_CODE_REMOTE=true CLAUDE_PROJECT_DIR="$2" FAKE_GH_AUTH_OK=1 BKIT_CLOUD_ALLOWLIST_FINGERPRINT=deadbeef bash "$3" 2>/dev/null' _ "$FAKE_BIN:/usr/bin:/bin" "$WORKDIR" "$BOOTSTRAP_SH"
-  [ "$status" -eq 0 ]
-  [[ "$output" == *"WARNING"* ]]
-  [[ "$output" == *"abcd1234"* ]]
-  [[ "$output" == *"deadbeef"* ]]
-}
-
-@test "fingerprint: every other warning reaches stdout, and a non-8-hex value never does" {
-  mkdir -p "$WORKDIR/.bkit"
-  printf '{"domains":["example.com"],"fingerprint":"abcd1234"}\n' >"$WORKDIR/.bkit/allowlist.json"
-  stdout_only() {
-    bash -c 'printf "" | env -i PATH="$1" CLAUDE_CODE_REMOTE=true CLAUDE_PROJECT_DIR="$2" FAKE_GH_AUTH_OK=1 "${@:4}" bash "$3" 2>/dev/null' _ "$FAKE_BIN:/usr/bin:/bin" "$WORKDIR" "$BOOTSTRAP_SH" "$@"
-  }
-  # Unset: the warning names the variable and the expected fingerprint.
-  run stdout_only
-  [ "$status" -eq 0 ]
-  [[ "$output" == *"WARNING: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is not set"* ]]
-  [[ "$output" == *"abcd1234"* ]]
-  # Not 8 hex characters: warned on stdout, the value is never printed.
-  run stdout_only BKIT_CLOUD_ALLOWLIST_FINGERPRINT='not-hex-SECRET-value'
-  [ "$status" -eq 0 ]
-  [[ "$output" == *"not an 8-hex fingerprint"* ]]
-  [[ "$output" != *"not-hex-SECRET-value"* ]]
-  # Expected fingerprint unavailable.
-  printf '{"domains":["example.com"]}\n' >"$WORKDIR/.bkit/allowlist.json"
-  run stdout_only BKIT_CLOUD_ALLOWLIST_FINGERPRINT=abcd1234
+  run run_bootstrap env FAKE_GH_AUTH_OK=1
   [ "$status" -eq 0 ]
-  [[ "$output" == *"WARNING: the expected fingerprint is unavailable"* ]]
+  [[ "$output" != *"allowlist"* ]]
+  [[ "$output" != *"fingerprint"* ]]
 }
