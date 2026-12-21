## Session Prompt — this run's, newer than everything below

Run $bkit-plan #543 publish=false via router and Codex SKILL.md. New FID registered, no prior branch. Start from MAIN for standard bkit setup. Merge dev --no-edit immediately after setup, stop on conflict. In progress verified. Main has foreign .bkit/friction.jsonl as well, preserve it. Latest scope revision https://github.com/cbartens/bkit/issues/543#issuecomment-7856453429 and actual dev determine remaining work. Removes: misleading tracker and output-reader setup tips on non-Claude hosts. Plan only residual catalogue.ts and detect.ts parity, preserve existing host-specific gh-mcp token logic where correct, verify Antigravity, no new tips system or changes to token transport. Coordinate related host settings; list exact sensitive changes for owner, never assume approval. Local phase only, finish to hold BEFORE branches land, no remote, no editing dev. Report final SHA and handoff.

## Issue description — oldest

### Narrative

#### Context

bkit already detects configuration and adoption gaps: `bkit install` / `bkit check` / `bkit doctor` run a detector engine (`.bkit/core/engine/checks/`) and write `.bkit/advisories.md` — pre-written `Detect:` / `Action:` items covering tracker, MCP/token, env, branch protection, CI drift, cloud, and more.

**Nothing surfaces any of this inside a workflow.** Every workflow ends with "display `<workflow>-summary.md` verbatim, HARD STOP" and no step reads `.bkit/advisories.md` or nudges toward an unadopted template. A consumer can run design → ship with no tracker, no Serena, no CI workflow, and never be told — so the highest-value setup work stays invisible until something breaks.

### Success Criteria

#### Goal

A new `bkit tips` CLI verb that runs at the **end of every workflow** (build / ship / debug / design / plan) and appends a short, priority-ordered "Setup tips" section listing anything **not yet configured**.

Content is **custom-authored prose in a tip catalogue** — deliberately *not* the advisory strings — and covers **every template in `.bkit/templates.md` plus the tracker decision**, not only what today's detectors happen to catch.

## Non-goals

- Replacing `.bkit/advisories.md` or the `install` / `check` / `doctor` detectors.
- Gating anything — `bkit tips` exits 0 always.
- Detecting cloud/dashboard state beyond the local artifact (see Detection).

## Design

### Tip catalogue — single source

New module `.bkit/core/engine/checks/tips/catalogue.ts`. One entry per template/tool/tracker, text and detection colocated so they cannot drift:

```ts
interface SetupTip {
  id: string;                        // "tracker", "serena", "vale", …
  priority: number;                  // rank (registry below)
  title: string;                     // one-line label
  detect: (cwd: string) => boolean;  // true = NOT configured → tip fires
  tip: string;                       // custom-authored action text (self-contained)
  docs?: string;                     // e.g. ".bkit/templates.md § Serena"
}
```

Coverage: tracker · Serena · `bkit-ci.yml` · direnv · `.bkit/.env` · Husky · `bkit-cloud.yml` · secrets-sync · launchd · Vale · slop-scan · Prettier · lint-staged · context-fetch (per provider: sentry/vercel/supabase/stripe/resend/inngest/cloudrun/expo/tavily/github/playwright/maestro) · graphify · Dependabot/Renovate · Prettier-tables · Cursor files · cloud bootstrap · cloud config.

### Priority registry

Ordered id list — the single reorderable knob. Default: comms/tracker (substrate above the whole lifecycle) → code quality (design→plan→build) → deploy quality (debug→ship) → hygiene → host/cloud plumbing last.

<!-- prettier-ignore -->
| # | Tip | Tier | Fires when | Why here |
| --- | --- | --- | --- | --- |
| 1 | `tracker` | comms | `bkit.issueTracker` absent (explicit `"none"` stays silent) | Every phase's first/last action is a tracker read/write — issue id, phase label, step comments, PR marker. Absent → all no-ops, shared state lost. Substrate beneath the whole lifecycle. |
| 2 | `gh-mcp` | comms | GitHub MCP server entry or `BKIT_GH_TOKEN` missing | Transport for #1 and PR create/read for ship. Configured-but-unreachable fails identically at the first call. |
| 3 | `bkit-env` | comms | `.bkit/.env` absent, or required keys blank | Canonical local secret file — the tokens #1/#2 and every MCP/provision block read. No file → nothing downstream authenticates. |
| 4 | `direnv` | comms | `.envrc` absent / not allowed | Loads #3 on `cd` so the editor and MCP servers see the tokens. Present-but-unloaded is the usual *silent* failure. |
| 5 | `serena` | code | `.serena/project.yml` absent / MCP entry absent | Symbol-level navigation for the code-reading agents in design/plan/build; absent → text-search fallback (weaker, slower changes). |
| 6 | `ci-workflow` | code | `.github/workflows/bkit-ci.yml` absent | Central merge gate (static + unit lanes). No gate → quality unvalidated, and `/bkit-ship` has no capstone to wait on. Enforced centrally, not per-machine. |
| 7 | `husky` | code | `.husky/pre-commit` absent | Same gates locally → fast pre-CI feedback; the hooks the workflow itself pushes through. |
| 8 | `prettier` | code | `.prettierignore` absent | Format baseline (`format:check`); also prevents the install-drift trap where prettier reformats bkit's layout. |
| 9 | `slop-scan` | code | `slop-scan.config.json` absent | Net-new slop delta — most real defect signal of the three lint lanes. |
| 10 | `vale` | code | `.vale.ini` absent | Prose lane (`lint:prose`) over docs/agents. |
| 11 | `lint-staged` | code | `.lintstagedrc.json` absent | Staged-file format inside the pre-commit hook — convenience over the CI gate above it. |
| 12 | `cloud-config` | deploy | cloud prerequisites absent (per `.bkit/cloud.md`) | Dashboard/repo prerequisites (`ANTHROPIC_API_KEY`, Actions write perms, Claude App) — set once to make cloud agents work at all. Surfaced early. |
| 13 | `cloud-bootstrap` | deploy | `.claude/hooks/bkit-cloud-bootstrap.sh` absent | Provisions the cloud session (installs the cloud toolchain). |
| 14 | `secrets-sync` | deploy | `scripts/secrets/` absent | One source → every store (Vercel/GCP/EAS/Supabase/GH Actions); deploy credential integrity. |
| 15 | `context-fetch` | deploy | no adopted fetch blocks in `.agents/context.md` | Runtime observability for `/bkit-debug` (Sentry/Vercel/Supabase/…). Debug precedes ship. |
| 16 | `graphify` | hygiene | `scripts/graphify/` absent | Architecture map for audits/orientation — on-demand by design. |
| 17 | `dependabot-renovate` | hygiene | neither config present | Dependency freshness; no bkit workflow reads it, so it cannot block a run. |
| 18 | `prettier-tables` | hygiene | script absent | Table-diff hygiene; maintainer-only ergonomics. |
| 19 | `cloud-workflow` | last | `.github/workflows/bkit-cloud.yml` absent | The router file itself — inert until you run cloud agents. Deprioritized. |
| 20 | `cursor-files` | last | `.cursor/settings.json` absent (Cursor host only) | Cloud-agent image + editor defaults. |
| 21 | `launchd` | last | `scripts/launchd/` absent (macOS GUI) | Dock-launched editors reaching tokens. Host plumbing, set once. |

**Why the tiers:** tier 1 = *can workflows communicate at all* (everything below is worthless without it); tier 2 = *is the change good* (design→build); tier 3 = *did it land well* (debug→ship); tier 4/5 = nice-to-have and host plumbing. This is the lifecycle order design > plan > build > debug > ship with the comms substrate hoisted above it.

### Detection & opt-out

Each `detect` is a cheap **local** check (file presence / env / `package.json`). A tip fires until the local artifact exists; the dashboard/cloud half lives in the tip's own text (e.g. "…also set `ANTHROPIC_API_KEY` in the cloud dashboard"). Any tip silences via the existing `package.json` `bkit.ignoreAdvisories: string[]` — no second key. Explicit `bkit.issueTracker: "none"` silences the tracker tip.

### Collector & CLI

- `collectTips(cwd)`: run detects → keep firing → sort by registry → dedupe → **cap at 3** (`--all` lifts the cap).
- `bkit tips` (`commands/tips.ts`): prints the ordered block, **exit 0 always**. Empty → prints nothing.

```
Setup tips for a smoother next run:
1. Serena — <one-line action>.  (see .bkit/templates.md § Serena)
2. …
`bkit tips --all` shows the rest.
```

### Workflow injection

One edit per workflow (`build`, `ship`, `debug`, `design`, `plan`). Append to the existing **Final return** step:

> Then append the output of `"{BKIT}" tips` verbatim as a `Setup tips` section; skip silently when empty.

Rendered to all hosts automatically (`{BKIT}` is host-agnostic; no new markers). `bkit-auto` needs none — it dispatches phases.

### Derived Test Matrix

#### Testing (vitest, per `docs/testing.md`)

- **Catalogue:** every entry has non-empty `id`/`title`/`tip`; every `docs` pointer resolves; every referenced template path exists under `.bkit/templates/`.
- **Registry:** total order, no duplicate ids, every catalogue id ranked.
- **Collector:** configured → silent; unconfigured → fires; priority sort; cap + `--all`; `ignoreAdvisories` drops.
- **CLI:** exit 0; empty input → no output.
- **Wording/injection:** all five workflow renders carry the `bkit tips` append.

### Docs

Add a short `bkit tips` reference to `.bkit/install.md`.

## Risks

- **Catalogue/maintenance drift** — custom text duplicates knowledge in `.bkit/templates.md`. Guarded by the coverage test (every referenced template path must exist); text itself is authored, not derived.
- **Nag fatigue** — mitigated by cap (3), local-artifact clearing (a tip disappears once the local half is done), and `ignoreAdvisories` opt-out.

## Open questions

- Cap of 3 vs. per-workflow cap?
- A `--json` output for tooling, or skip (YAGNI)?
- Should `cloud-config` / `cloud-bootstrap` split survive, or fold into one `cloud` tip?

### Tasks

Show unconfigured setup and adoption tips at workflow close.

## Issue comment — posted 2026-10-13T11:00:10.000Z

**Draft catalogue** — the custom tip text for every registry entry: *what to do*, *why you need it*, and the *exact action* when the user wants it. Once approved, each block becomes a `SetupTip` in `.bkit/core/engine/checks/tips/catalogue.ts`.

Every action is written to be self-contained, and each tip fires only until its local artifact exists (dashboard halves live in the tip text; silence any of them with `package.json` `bkit.ignoreAdvisories`).

---

## Ranking

<!-- prettier-ignore -->
| # | Tip | Tier | Fires when |
| --- | --- | --- | --- |
| 1 | `tracker` | comms | `bkit.issueTracker` absent (explicit `"none"` stays silent) |
| 2 | `gh-mcp` | comms | `github` MCP server entry or `BKIT_GH_TOKEN` missing |
| 3 | `bkit-env` | comms | `.bkit/.env` absent, or required keys blank |
| 4 | `direnv` | comms | `.envrc` absent / not allowed |
| 5 | `serena` | code | `.serena/project.yml` or its MCP entry absent |
| 6 | `ci-workflow` | code | `.github/workflows/bkit-ci.yml` absent |
| 7 | `husky` | code | `.husky/pre-commit` absent |
| 8 | `prettier` | code | `.prettierignore` absent |
| 9 | `slop-scan` | code | `slop-scan.config.json` absent |
| 10 | `vale` | code | `.vale.ini` absent |
| 11 | `lint-staged` | code | `.lintstagedrc.json` absent |
| 12 | `cloud-config` | deploy | cloud prerequisites absent (see tip text / `.bkit/cloud.md`) |
| 13 | `cloud-bootstrap` | deploy | `.claude/hooks/bkit-cloud-bootstrap.sh` absent |
| 14 | `secrets-sync` | deploy | `scripts/secrets/` absent |
| 15 | `context-fetch` | deploy | no adopted fetch blocks in `.agents/context.md` |
| 16 | `graphify` | hygiene | `scripts/graphify/` absent |
| 17 | `dependabot-renovate` | hygiene | neither `.github/dependabot.yml` nor `.github/renovate.json5` present |
| 18 | `prettier-tables` | hygiene | `scripts/prettier/bkit-insert-ignore.mjs` absent |
| 19 | `cloud-workflow` | last | `.github/workflows/bkit-cloud.yml` absent |
| 20 | `cursor-files` | last | `.cursor/settings.json` absent (Cursor host only) |
| 21 | `launchd` | last | `scripts/launchd/` absent (macOS GUI) |

---

## Tips

### 1. `tracker` — wire an issue tracker

- **Tip (do this):** No tracker is wired, so every workflow runs but its tracker calls are no-ops. Pick one — GitHub (browser OAuth, no PAT) or Linear — or opt out explicitly to silence this tip.
- **Why you need it:** bkit's workflows are built around an issue: they read it for context at the start and write progress back as they go. Without one, agents work blind — you have to paste in what they should be looking at — and there is no history of what changed or why. It is the groundwork every other workflow action stands on.
- **Action:**
  ```bash
  bkit install --claude --tracker=github     # or --cursor / --codex / --antigravity — name a host
  # Linear: bkit install --claude --tracker=linear   (needs BKIT_LINEAR_API_KEY)
  ```
  Opt out instead: `package.json` → `"bkit": { "issueTracker": "none" }`.

### 2. `gh-mcp` — make the GitHub MCP server reachable

- **Tip (do this):** The GitHub MCP server or its token is missing, so tracker and PR calls cannot connect. Add the server and set `BKIT_GH_TOKEN`.
- **Why you need it:** #1 decides *which* tracker you use; this is what actually lets bkit talk to GitHub. Turn the tracker on without this and nothing improves — bkit appears configured, but every attempt to read the issue or open the pull request fails silently. Confusing, because the setting looks correct.
- **Action:**
  ```jsonc
  // .mcp.json and .cursor/mcp.json → mcpServers
  { "github": { "url": "https://api.githubcopilot.com/mcp/" } }
  ```
  ```bash
  # .bkit/.env
  BKIT_GH_TOKEN=<fine-grained PAT (one owner) or classic PAT (many owners)>
  direnv allow   # then restart your editor so MCP servers reload
  ```

### 3. `bkit-env` — create the local secrets file

- **Tip (do this):** `.bkit/.env` is missing or its required keys are blank. Copy the example and fill it.
- **Why you need it:** This one file holds the passwords and tokens every bkit tool looks up. Without it, anything that has to sign in — the tracker, PRs, your runtime dashboards — simply cannot. Because so much depends on it, most other tips cannot work until this one is done.
- **Action:**
  ```bash
  cp .bkit/.env.example .bkit/.env   # then fill each key; file is gitignored
  ```

### 4. `direnv` — auto-load `.bkit/.env`

- **Tip (do this):** `.envrc` is missing or not allowed, so your tokens are not in the shell/editor environment. Adopt the direnv template and allow it.
- **Why you need it:** You can have every token saved and still have nothing work, because a saved file does nothing until something loads it. This is the most frustrating kind of breakage: nothing looks wrong, yet every sign-in fails. direnv loads the file the moment you enter the folder, so your editor and the tools just see the tokens.
- **Action:**
  ```bash
  brew install direnv        # then add the shell hook (see direnv docs)
  cp .bkit/templates/.envrc .envrc
  direnv allow
  ```

### 5. `serena` — wire symbol-level code navigation

- **Tip (do this):** Serena is not wired, so code-reading agents fall back to text search. Install it, drop in its config, and register the MCP server.
- **Why you need it:** Without it, agents find code by searching for words, which is slow and misses places that matter but are spelled differently. With it they go straight to the right definition or every place something is used — so they change less of your code by accident, spend less of its attention, and get the job done with fewer rounds of you correcting them. It stays read-only, so it can never edit your files behind the gates.
- **Action:**
  ```bash
  brew install uv
  uv tool install -p 3.13 serena-agent          # PyPI serena-agent, CLI serena
  mkdir -p scripts/serena .serena
  cp -R .bkit/templates/scripts/serena/* scripts/serena/
  cp .bkit/templates/.serena/project.yml .serena/project.yml
  # merge .bkit/templates/bkit-serena.mcp.json into .mcp.json; set typescript_version to match package.json
  ```
  Trust the repo path in `~/.serena/serena_config.yml` → `trusted_project_path_patterns`. Details: `.bkit/templates.md § Serena`.

### 6. `ci-workflow` — adopt the CI workflow

- **Tip (do this):** No `bkit-ci.yml`, so nothing validates code and `/bkit-ship` has nothing to wait on. Copy the template and name your default branch + Node version.
- **Why you need it:** This is the automatic check that runs on every change. Without it, no test or check stands between your work and a merge — broken code can land and nobody finds out until later. It is also what the "ship" step waits for: with no check, "it shipped" means very little.
- **Action:**
  ```bash
  mkdir -p .github/workflows
  cp .bkit/templates/.github/workflows/bkit-ci.yml .github/workflows/bkit-ci.yml
  # replace `main` with your default branch and {{NODE_VERSION}} with your Node major
  ```
  Then add the gate scripts (`typecheck`, `lint`, `format:check`, `lint:prose`, `slop:delta`, `test`) — see `.bkit/templates.md § Gate tool scripts`.

### 7. `husky` — local git hooks

- **Tip (do this):** The Husky hooks are missing, so the gates run only in CI. Install Husky and adopt the two hooks.
- **Why you need it:** These catch mistakes the moment you commit or push, on your own machine, instead of minutes later in the cloud. Without them you find out about a broken change after the fact, from a red build — after an agent has already moved on and it costs more to fix.
- **Action:**
  ```bash
  pnpm add -D husky@^9.1.7
  # package.json → "prepare": "husky"
  cp .bkit/templates/.husky/pre-commit .husky/pre-commit
  cp .bkit/templates/.husky/pre-push   .husky/pre-push
  chmod +x .husky/pre-commit .husky/pre-push
  ```

### 8. `prettier` — formatting baseline

- **Tip (do this):** `.prettierignore` is missing. Copy it before running prettier, then add `format:check`.
- **Why you need it:** Without it, everyone's spacing and line breaks differ, so every review is full of noise and the real change is hard to spot. Copying it first also stops the formatter from "fixing" the files bkit manages, which would otherwise show up as bogus conflicts on the next update.
- **Action:**
  ```bash
  pnpm add -D prettier@^3.5.3
  cp .bkit/templates/.prettierignore .prettierignore
  # package.json → "format:check": "prettier --check ."
  ```

### 9. `slop-scan` — net-new slop delta

- **Tip (do this):** `slop-scan.config.json` is missing, so the slop gate has nothing to run. Adopt the config and its plugin.
- **Why you need it:** It catches AI-generated filler and dead code that looks perfectly fine when you skim a diff. Without it, that filler piles up until the codebase stops being trustworthy — and nobody notices the moment it crept in.
- **Action:**
  ```bash
  pnpm add -D slop-scan@^0.3.0
  mkdir -p scripts/slop
  cp .bkit/templates/slop-scan.config.json slop-scan.config.json
  cp .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs scripts/slop/
  # package.json → "lint:slop": "slop-scan scan .", "slop:delta": "bkit ci slop"
  ```

### 10. `vale` — prose lint

- **Tip (do this):** `.vale.ini` is missing, so the prose lane (`lint:prose` over docs/agents) enforces nothing. Install Vale and adopt the config + House styles.
- **Why you need it:** Nearly everything bkit ships — docs, rules, guides — is writing, and agents read it. Without a check, that writing slowly fills with vague, padded sentences that waste the time of everyone and everything reading it. This keeps it tight.
- **Action:**
  ```bash
  brew install vale
  cp .bkit/templates/.vale.ini .vale.ini
  mkdir -p .vale/styles
  cp -R .bkit/templates/.vale/styles/House .vale/styles/House
  vale sync
  ```

### 11. `lint-staged` — staged-file formatting

- **Tip (do this):** `.lintstagedrc.json` is missing, so the pre-commit hook has no rule set. Adopt it.
- **Why you need it:** Tidies only the handful of files you're actually about to commit, in a second. Without it, the pre-commit step is either doing nothing useful or slow enough that people start skipping it — and a check people skip is worse than none.
- **Action:**
  ```bash
  pnpm add -D lint-staged@^17.0.0 prettier@^3.5.3
  cp .bkit/templates/.lintstagedrc.json .lintstagedrc.json
  ```

### 12. `cloud-config` — cloud agent prerequisites

- **Tip (do this):** The cloud-agent prerequisites are not set. If you want bkit's workflows to run in the cloud, do these once.
- **Why you need it:** Set this up once and bkit can run itself: a change that passes its checks gets shipped, one that fails gets investigated, with nobody sitting there. Without it, bkit only works while you're at the keyboard.
- **Action:**
  ```bash
  bkit install --claude --tracker=github --auto=claude   # records the choice
  gh secret set ANTHROPIC_API_KEY                        # value from console.anthropic.com
  # then: /install-github-app in Claude Code; and
  # Settings → Actions → General → Read and write + allow PR creation
  ```
  Full checklist: `.bkit/cloud.md`.

### 13. `cloud-bootstrap` — cloud session bootstrap hook

- **Tip (do this):** The Claude cloud SessionStart hook is missing, so cloud sessions start without bkit's toolchain. Copy it.
- **Why you need it:** A cloud session starts on a bare machine with none of your setup. Without this, it begins missing the tools bkit needs and fails halfway through for a reason that has nothing to do with your code — a waste of a run.
- **Action:**
  ```bash
  mkdir -p .claude/hooks
  cp .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh .claude/hooks/
  ```

### 14. `secrets-sync` — one source, every secrets store

- **Tip (do this):** `scripts/secrets/` is missing, so deploy credentials are maintained by hand per store. Adopt the sync tool.
- **Why you need it:** The same password usually lives in several places — hosting, database, CI, and so on. Keeping them in step by hand is a losing game: one drifts and you get "works on my machine, broken in production", which is the slowest kind of bug to track down. This keeps them all matching and proves it.
- **Action:**
  ```bash
  mkdir -p scripts/secrets
  cp .bkit/templates/scripts/secrets/* scripts/secrets/
  # edit bkit-secrets.config.mjs only; then:
  node scripts/secrets/bkit-secrets.mjs sync --dry-run
  ```

### 15. `context-fetch` — runtime observability for `/bkit-debug`

- **Tip (do this):** No context-fetch blocks adopted in `.agents/context.md`, so `/bkit-debug` cannot reach your runtime logs. Copy the blocks for your stack.
- **Why you need it:** It gives the debug agent the real logs and error reports from your live systems instead of leaving it to guess from the code. Without it, debugging is guesswork and genuine problems stay hidden because nothing ever pulls in the evidence.
- **Action:**
  ```bash
  # copy the fetch + provision + domains + mcp-servers blocks you want from
  # .bkit/templates/context/bkit-<provider>.md   e.g. sentry, vercel, supabase, expo, github
  # below <!-- bkit:end --> in .agents/context.md, then set the secret env vars and: direnv allow
  ```

### 16. `graphify` — architecture map

- **Tip (do this):** `scripts/graphify/` is missing, so audits and orientation have no code graph. Adopt the scripts if you want the map.
- **Why you need it:** It draws an up-to-date map of how your code fits together. Without it, agents and audits have to reconstruct the architecture by hand every time — slower, and easy to get wrong — so they miss how a change ripples outward.
- **Action:**
  ```bash
  uv tool install "graphifyy[sql]"
  cp -R .bkit/templates/scripts/graphify scripts/graphify
  cp .bkit/templates/.graphifyignore .graphifyignore
  cp .bkit/templates/docs/capabilities.md docs/capabilities.md
  # add the graph* scripts to package.json (see .bkit/templates.md § graphify)
  ```

### 17. `dependabot-renovate` — dependency updater

- **Tip (do this):** No Dependabot or Renovate config. Pick one and land it on the default branch.
- **Why you need it:** It keeps your dependencies and pinned tools fresh through small, easy-to-review updates. Nothing in bkit depends on it, which is why it's low priority — but skip it and you inherit one big, risky upgrade later instead of many small safe ones.
- **Action:**
  ```bash
  cp .bkit/templates/.github/dependabot.yml .github/dependabot.yml
  gh api -X PUT 'repos/{owner}/{repo}/vulnerability-alerts'
  gh api -X PUT 'repos/{owner}/{repo}/automated-security-fixes'
  # or Renovate: cp .bkit/templates/.github/renovate.json5 and install the app
  ```

### 18. `prettier-tables` — keep table diffs to the changed row

- **Tip (do this):** The prettier-tables script is missing. Adopt it if you maintain markdown tables.
- **Why you need it:** Changing one cell in a table normally re-formats the whole table, so a one-word edit shows up as a wall of changes and reviewers can't see what actually moved. This keeps the diff to the row you touched.
- **Action:**
  ```bash
  mkdir -p scripts/prettier
  cp .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs scripts/prettier/
  node scripts/prettier/bkit-insert-ignore.mjs
  ```

### 19. `cloud-workflow` — post-CI router workflow

- **Tip (do this):** Only needed if you run cloud agents: copy `bkit-cloud.yml` so CI results route to the right workflow.
- **Why you need it:** It's the switchboard that sends a passing cloud build to "ship" and a failing one to "debug" automatically. It only matters if you run things in the cloud at all — which is why it sits near the bottom: for a purely local setup it does nothing.
- **Action:**
  ```bash
  cp .bkit/templates/.github/workflows/bkit-cloud.yml .github/workflows/bkit-cloud.yml
  bkit install --auto=claude   # or --auto=opencode (needs --opencode=<provider> first)
  ```

### 20. `cursor-files` — Cursor editor + cloud image

- **Tip (do this):** Cursor-only: copy the editor settings and cloud-agent image files.
- **Why you need it:** One file sets your editor's defaults, the others describe the machine Cursor's cloud runs on. Without them, cloud runs start bare and fail on missing tools, and your editor doesn't follow the project's conventions — so your formatting drifts from everyone else's.
- **Action:**
  ```bash
  cp .bkit/templates/.cursor/settings.json   .cursor/settings.json
  cp .bkit/templates/.cursor/environment.json .cursor/environment.json
  cp .bkit/templates/.cursor/Dockerfile      .cursor/Dockerfile
  ```

### 21. `launchd` — tokens for Dock-launched apps

- **Tip (do this):** macOS GUI only: install the launchd loader so apps launched from the Dock/Finder get your tokens.
- **Why you need it:** Apps opened from the Dock don't see your tokens the way a terminal does. Without this, a GUI editor starts signed-out and every token-using call fails — while the exact same command works fine in the terminal, which makes it maddening to diagnose. Setup is one-time; rotating a token afterwards needs no extra steps.
- **Action:**
  ```bash
  mkdir -p scripts/launchd ~/.config/bkit
  cp .bkit/templates/scripts/launchd/bkit-launchd-env.sh scripts/launchd/ && chmod +x scripts/launchd/bkit-launchd-env.sh
  cp .bkit/templates/scripts/launchd/launchd.env.example ~/.config/bkit/launchd.env && chmod 600 ~/.config/bkit/launchd.env
  cp .bkit/templates/scripts/launchd/ai.bkit.launchd.plist ~/Library/LaunchAgents/   # set {{SCRIPT_PATH}} / {{ENV_FILE}}
  launchctl bootstrap gui/$UID ~/Library/LaunchAgents/ai.bkit.launchd.plist
  ```

---

Open questions this draft surfaces: does each tip print both the one-liner **and** the action block, or does `bkit tips` print the one-liner and only `bkit tips --<id>` (or the linked doc) expand the action? The cap of 3 works either way, but the action blocks above are long enough that the default output should stay one-line.

## Issue comment — posted 2026-10-14T06:15:55.000Z

Needs to integrate with https://github.com/cbartens/bkit/issues/543 and how we talk about templates and their benefits 

Note: Additional benefit of Serena is reduced token usage, see https://github.com/cbartens/bkit/issues/550

## Issue comment — posted 2026-10-14T06:59:21.000Z

**Tip candidate: GitHub Actions notifications** (from #552)

bkit agents post issue and PR comments as the owner's own account, and every workflow those comments trigger, even one that skips, sends that account a GitHub "CI activity" notification. In this repo that buried a maintainer's question for two months (`claude.yml` alone produced 1000+ skipped runs; it's removed in `6779c516`). Consumers get the same thing from `bkit-cloud.yml`: app-gether-life has had 400 skipped runs.

Suggested tip text: *"bkit's agents comment as you, so every workflow they trigger notifies you. To see only failures: GitHub → Settings → Notifications → System → Actions → 'Only notify for failed workflows'."*

Detection: none possible. GitHub's API doesn't expose a user's notification settings, so this has to be a show-once tip (or one line in the install docs), not a detected gap. That fits the issue's existing non-goal of not detecting dashboard state.

## Issue comment — posted 2026-10-14T07:42:22.000Z

**Tip candidates: cut MCP load and project-ID lookups** (from #549)

Two Claude Code tips from the #549 measurements. Unlike the notifications tip, both can be detected from local files. Order them `mcp-scope` first: locking the repo's own servers to one project is what makes it safe to turn the connectors off afterwards.

### `mcp-scope`: lock project MCP servers to one project

- **Fires when:** `.mcp.json` has a Sentry or Supabase server whose URL isn't locked to a project.
- **Tip:** *"Your Sentry / Supabase MCP server can reach every project, so agents spend calls looking up IDs first. Lock its URL to this project and the lookup tools disappear."*
- **Why:** in 456 transcripts from a consumer repo, about 130 MCP calls were agents only looking up IDs (`find_organizations`, `find_projects`, `list_projects`).
- **Action:**
  - Sentry: `https://mcp.sentry.dev/mcp/<org>/<project>`. Calls default to that org and project, and `find_organizations` / `find_projects` are hidden. Source: [docs.sentry.io/ai/mcp](https://docs.sentry.io/ai/mcp/).
  - Supabase: `https://mcp.supabase.com/mcp?project_ref=<ref>&read_only=true`. `project_ref` removes `list_projects`; `read_only` runs SQL as a read-only database user. Confirmed only on directory pages that mirror Supabase's docs, so check against Supabase's own docs before shipping the tip.
  - Vercel: its docs describe project-specific MCP URLs, but the exact format is unconfirmed. Leave it out until it's checked.
- **Limit:** this only works for servers in the repo's `.mcp.json`. claude.ai connectors can't be locked per repo, and in the measured repo every Sentry, Supabase and Vercel call went through those connectors.

### `claude-connectors`: stop loading claude.ai connectors in this repo

- **Fires when:** neither `.claude/settings.json` nor `.claude/settings.local.json` sets `disableClaudeAiConnectors`.
- **Tip:** *"Claude Code loads every connector on your claude.ai account in every repo, and their tool names are re-sent on every request even when unused. Once agents here no longer use any connector, turn them off for this repo."*
- **Why:** the connector tool names were about 12k tokens per request in the measured repo. That's about 3–4% of total cost, the largest removable part of the starting load.
- **What it does:** Claude Code stops loading the account's claude.ai connectors wherever the setting applies. This covers Claude Code sessions in the terminal and in the desktop app.
- **What it doesn't touch:** the repo's `.mcp.json` servers (including bkit's tracker server), servers added with `claude mcp add`, and the connectors themselves. They still work in claude.ai and desktop-app chats, and in cloud routines.
- **Action:**
  1. First move anything agents use through a connector onto `.mcp.json` (see `mcp-scope`), a context-fetch block or the provider's CLI.
  2. Then add `"disableClaudeAiConnectors": true` to `.claude/settings.json`. bkit's install keeps keys it doesn't own.
  3. One person who wants connectors back sets `false` in their `.claude/settings.local.json`.
  4. Check with `/context` before and after.
- **Not shipped as a bkit default:** it also hides each user's personal connectors (Gmail, Drive, …), and it would break any workflow that still runs through one. And because install puts template keys back, it couldn't be turned off in `.claude/settings.json`.

## Issue comment — posted 2026-10-14T08:14:52.000Z

**Tip candidate: summarise long sessions earlier** (from #549)

### `compaction-window`: set an earlier auto-summarise point

- **Fires when:**
  - Claude Code host: neither `.claude/settings.json` nor `.claude/settings.local.json` sets `autoCompactWindow`.
  - Codex host: `.codex/config.toml` has no top-level `model_auto_compact_token_limit`.
- **Tip:** *"Long sessions and subagents only summarise near the model's full window (close to 1M tokens on 1M models), so every request re-reads a huge context. Set an earlier summarise point, e.g. 300k."*
- **Why:**
  - In 456 transcripts from a consumer repo, re-reading context made up most of the cost: median 228k tokens per request.
  - Only 1 of 323 subagents ever summarised.
  - Re-reads above 300k came to 13.6% of total cost. That's a ceiling, before the cost of writing summaries and any re-reads afterwards.
- **Action:**
  - Claude Code: add `"autoCompactWindow": 300000` to `.claude/settings.json` (bkit's install keeps keys it doesn't own). One person can override it in `.claude/settings.local.json`.
  - Codex: add `model_auto_compact_token_limit = 300000` to `.codex/config.toml`, **above the first `[section]` header**. Placed below one, the key belongs to that section and silently does nothing. Codex reads the file only once the project is trusted.
  - Subagents inherit the setting on both hosts. Verified live for Claude Code 2.1.299; for Codex 0.162.1, from reading its source.
  - opencode, Cursor and Antigravity have no direct setting. See `.bkit/providers.md` § Context compaction.
- **Caution, for the tip text:**
  - Summaries lose detail.
  - A window set too low kills agents. Claude Code ends a subagent whose context refills to the limit within 3 turns of a summary, 3 times in a row (`Autocompact is thrashing`). Keep the window well above the largest single tool result.
  - 300k hasn't been quality-checked on a real build yet. Update the suggested value once it has.
- **Docs pointer:** `.bkit/providers.md § Context compaction`.

## Issue comment — posted 2026-10-14T08:55:29.000Z

**Revised catalogue and how tips fit with advisories.** This replaces the draft catalogue in the first comment and covers the three candidates from later comments.

## Decisions

1. **One check per gap.** If an advisory already detects a gap, the tip reuses that advisory's check and its id. New checks are written only for gaps nothing detects today.
2. **Two kinds of text, one list.** Each tip carries a plain-English line and "why" for the person, plus agent steps for `.bkit/advisories.md`. Both live in the same catalogue entry.
3. **`advisories.md` gets a "Setup tips" section** listing every tip that currently applies. It replaces the blanket "Templates (adopt, do not skip)" line at the top of the file with one item per template.
4. **The end of each workflow shows the top three tips** and points to `.bkit/advisories.md` for the rest.
5. **Tips never name a specific outside service** (an error tracker, a host, a database). They describe the problem in general terms. Examples of specific services go only in the agent steps.
6. **Cap stays at 3. No `--json`.** The three cloud tips merge into one `cloud` tip.
7. **Tips don't use the network.** `bkit tips` runs only local checks (files, settings, environment). The cloud checks that call GitHub (the `ANTHROPIC_API_KEY` secret, the Actions permissions) stay install-time advisories only.

## Turning tips off

`package.json` → `bkit.ignoreAdvisories` silences a tip by id. Where a tip reuses an advisory, both go quiet together. Today only two advisories can be silenced (the "Coverage" row of the `ignoreAdvisories` table under `.bkit/install.md` § Install lifecycle), so this change makes every tip-backed advisory silenceable, and that row changes with it. Blockers stay unsilenceable.

## Same benefit wording everywhere (#505)

Three places describe what a template gives you, and they must say the same thing:

<!-- prettier-ignore -->
| Place | Reader | Length |
| --- | --- | --- |
| `README.md` § Templates ready to adopt | a visitor deciding whether to use bkit | one row per template group |
| `.bkit/templates.md`, each section's opening lines | the agent adopting the template | a few lines, with exact steps |
| the tip's "why" | the person, at the end of a workflow | two or three sentences |

The tip's "why" is the full version of the claim. The README row is its one-line summary, and the `templates.md` opener says the same for agents. When one changes, the other two change in the same commit. Nothing checks this automatically: by our rule, tests check behaviour, not wording.

Where the README already says it well, the tips below reuse its phrases (Serena: "look up code the way your editor does"; slop-scan: "junk code AI tends to write"). The README's context-connectors row is generic too ("error trackers, hosting, databases"), which is the model for decision 5.

## Terms

Explained once here so the tips can use them freely:

- **issue tracker:** where your to-do items live (GitHub Issues or Linear).
- **token:** either a password-like key that lets bkit sign in to a service for you, or the unit AI models measure text in. Each tip makes clear which.
- **agent:** the AI assistant running bkit's workflows.
- **MCP server:** a connection that lets an agent use an outside service directly.

## Ranking

<!-- prettier-ignore -->
| # | Tip | Group | Check |
| --- | --- | --- | --- |
| 1 | `tracker` | can bkit talk to anything | reuses `tracker-setup-none` |
| 2 | `gh-mcp` | can bkit talk to anything | reuses `gh-mcp-token-unset-shell` / `-empty-shell`; new: `github` server entry missing while the tracker is GitHub |
| 3 | `bkit-env` | can bkit talk to anything | reuses `mcp-env-missing-dotenv` |
| 4 | `direnv` | can bkit talk to anything | reuses `mcp-env-direnv-missing` / `-not-allowed` |
| 5 | `serena` | is the change good | new |
| 6 | `ci-workflow` | is the change good | new |
| 7 | `husky` | is the change good | new |
| 8 | `prettier` | is the change good | new |
| 9 | `slop-scan` | is the change good | new |
| 10 | `vale` | is the change good | new |
| 11 | `lint-staged` | is the change good | new |
| 12 | `cloud` | did it land well | new, local half only (decision 7) |
| 13 | `secrets-sync` | did it land well | new |
| 14 | `context-fetch` | did it land well | reuses `context-fetch-missing` |
| 15 | `compaction-window` | running cost | new |
| 16 | `mcp-scope` | running cost | new |
| 17 | `claude-connectors` | running cost | new |
| 18 | `graphify` | nice to have | new |
| 19 | `dependabot-renovate` | nice to have | reuses `dep-updater-absent` |
| 20 | `prettier-tables` | nice to have | new |
| 21 | `cursor-files` | only some setups | new |
| 22 | `launchd` | only some setups | new |

"Running cost" is a new group. It sits after the lifecycle groups because none of these tips block a workflow, but they cost money on every run. `compaction-window` comes first because it's the biggest saving (up to 13.6% of total cost, against about 3–4% for connectors). `mcp-scope` comes before `claude-connectors`, because locking the project's own servers is what makes it safe to switch connectors off.

## End-of-workflow output

```
Setup tips for a smoother next run:
1. <line>  Ask your agent: "<sentence>"
2. …
3. …
All tips, with details: .bkit/advisories.md § Setup tips (refreshed by bkit check).
```

## Tips

Each tip has:

- **Line:** what's printed at the end of a workflow.
- **Why:** what goes wrong without it.
- **Ask your agent:** a sentence the person can paste into their coding assistant.
- **Agent steps:** what `advisories.md` points the agent to.
- **Fires when:** when the tip shows.

Exact commands stay where they already live, so they can't drift apart.

### Can bkit talk to anything at all

#### 1. `tracker`: connect an issue tracker

- **Line:** bkit isn't connected to an issue tracker, so it can't read the task it's working on or record what it did. Connect GitHub or Linear, or switch this tip off if you don't want one.
- **Why:** Every workflow starts by reading the issue it's working on and reports progress back to it as it goes. Without a tracker, you have to paste in what the agent should look at each time, and nothing records what changed or why.
- **Ask your agent:** "Connect bkit to GitHub Issues (or Linear) as its issue tracker."
- **Agent steps:** `.bkit/install.md` § Optional post-install decisions. Opt out with `"bkit": { "issueTracker": "none" }` in `package.json`.
- **Fires when:** `bkit.issueTracker` is absent.

#### 2. `gh-mcp`: give bkit its GitHub token

- **Line:** You chose GitHub as your tracker, but bkit has no GitHub token, so every attempt to read an issue or open a pull request will fail. Add the token.
- **Why:** Choosing GitHub only tells bkit where your issues live. The token is what lets it actually sign in. Without it the setting looks right but nothing works, which is confusing to track down.
- **Ask your agent:** "Set up the GitHub token bkit needs (`BKIT_GH_TOKEN`) and check it loads."
- **Agent steps:** `.bkit/install.md` § Local env setup.
- **Fires when:** `bkit.issueTracker` is `github` and either the `github` server entry is missing or the token advisory fires. People with no tracker, or with Linear, never see it.

#### 3. `bkit-env`: create bkit's private settings file

- **Line:** bkit's private settings file (`.bkit/.env`) is missing or has blank entries, so nothing that needs to sign in can. Create it and fill it in.
- **Why:** This one file holds the sign-in tokens every bkit tool reads. It's never shared or committed. Most other tips depend on it, so do this one early.
- **Ask your agent:** "Create `.bkit/.env` from the example and tell me which values I need to fill in."
- **Agent steps:** `.bkit/install.md` § Local env setup.
- **Fires when:** `mcp-env-missing-dotenv` fires.

#### 4. `direnv`: load that file automatically

- **Line:** Your sign-in tokens are saved but not being loaded, so sign-ins will fail even though the file looks right. Set up direnv so they load whenever you open the project.
- **Why:** A saved file does nothing until something reads it. This is the most frustrating kind of breakage: nothing looks wrong, but every sign-in fails. direnv (a small tool that loads settings when you open a folder) fixes it once.
- **Ask your agent:** "Set up direnv for this project so `.bkit/.env` loads automatically."
- **Agent steps:** `.bkit/templates.md` § direnv.
- **Fires when:** `mcp-env-direnv-missing` or `mcp-env-direnv-not-allowed` fires.

### Is the change good

#### 5. `serena`: let agents look code up directly

- **Line:** Agents are finding code by searching for words, which is slower, costs more, and misses things. Set up Serena so they can look code up directly.
- **Why:** Serena lets agents look up code the way your editor does ("where is this defined, and what uses it?") instead of guessing from text search and reading whole files. That means fewer accidental changes, fewer rounds of you correcting them, and lower running costs because they read less (#550). It can only look things up, never change your files.
- **Ask your agent:** "Set up Serena for this project using bkit's template."
- **Agent steps:** `.bkit/templates.md` § Serena.
- **Fires when:** `.serena/project.yml` or its MCP server entry is absent.

#### 6. `ci-workflow`: automatic checks on every change

- **Line:** Nothing checks your changes automatically before they're merged, so broken code can land unnoticed. Add bkit's check workflow.
- **Why:** This runs your tests and checks on GitHub every time something changes, and bkit's ship step waits for it to pass before merging. Without it, "shipped" only means "merged", not "checked".
- **Ask your agent:** "Add bkit's CI workflow and the scripts it needs."
- **Agent steps:** `.bkit/templates.md` § CI workflow and § Gate tool scripts.
- **Fires when:** `.github/workflows/bkit-ci.yml` is absent.

#### 7. `husky`: catch problems before they leave your machine

- **Line:** Mistakes are only caught after changes reach GitHub. Add the local checks so they're caught the moment a change is saved to git.
- **Why:** These run the same checks on your own computer, in seconds, whenever a change is committed or pushed. Without them you find out minutes later from a failed build, after the agent has moved on and fixing it costs more.
- **Ask your agent:** "Set up bkit's Husky git hooks."
- **Agent steps:** `.bkit/templates.md` § Git hooks.
- **Fires when:** `.husky/pre-commit` is absent.

#### 8. `prettier`: consistent formatting

- **Line:** There's no shared formatting setup, so reviews fill up with spacing changes that hide the real ones. Add Prettier with bkit's ignore file.
- **Why:** Prettier (a code formatter) makes every file follow the same layout. bkit's ignore file stops it reformatting bkit's own files, which would otherwise show up as false changes every time bkit updates.
- **Ask your agent:** "Set up Prettier using bkit's template, ignore file first."
- **Agent steps:** `.bkit/templates.md` § Prettier.
- **Fires when:** `.prettierignore` is absent.

#### 9. `slop-scan`: catch junk code

- **Line:** Nothing catches the junk code AI tends to write. Add slop-scan so new junk gets flagged before it's merged.
- **Why:** Filler and dead code look fine when you skim a change, so they pile up unnoticed until the codebase is hard to trust. slop-scan flags only new problems, so it won't bury you in old ones.
- **Ask your agent:** "Set up slop-scan using bkit's template."
- **Agent steps:** `.bkit/templates.md` § slop-scan.
- **Fires when:** `slop-scan.config.json` is absent.

#### 10. `vale`: keep written docs tight

- **Line:** Nothing checks the project's written docs, so they slowly fill with vague, padded wording that agents then have to read. Add Vale.
- **Why:** Agents read your docs and instructions on every run. Padded writing costs time and money every time it's read, and vague rules get followed vaguely. Vale (a writing checker) flags it.
- **Ask your agent:** "Set up Vale with bkit's House styles."
- **Agent steps:** `.bkit/templates.md` § Vale.
- **Fires when:** `.vale.ini` is absent.

#### 11. `lint-staged`: quick tidy-up on commit

- **Line:** The commit check has nothing to run. Add lint-staged so it tidies just the files you're committing.
- **Why:** It formats only the handful of files in each change, in about a second. Without it the commit check either does nothing or is slow enough that people start skipping it.
- **Ask your agent:** "Set up lint-staged using bkit's template."
- **Agent steps:** `.bkit/templates.md` § lint-staged.
- **Fires when:** `.lintstagedrc.json` is absent.

### Did it land well

#### 12. `cloud`: finish cloud setup

- **Line:** You've turned on cloud agents, but setup isn't finished, so cloud runs will stop partway. Finish the remaining steps.
- **Why:** With cloud agents, bkit runs on its own: a change that passes its checks gets shipped and one that fails gets investigated, with nobody at the keyboard. That only works once every piece is in place.
- **Ask your agent:** "Check my cloud-agent setup and tell me what's left."
- **Agent steps:** `.bkit/cloud.md`; `.bkit/templates.md` § Cloud-agent workflow.
- **Fires when:** `bkit.cloudAgents` is set and `.github/workflows/bkit-cloud.yml` is absent, or (for Claude) `.claude/hooks/bkit-cloud-bootstrap.sh` is absent. People who never chose cloud agents never see it. The "you could turn cloud agents on" nudge stays the `cloud-router-none` advisory.

#### 13. `secrets-sync`: keep passwords the same everywhere

- **Line:** Your deployment passwords are updated by hand in each service. Add bkit's sync tool so they're set in one place and copied everywhere.
- **Why:** The same password usually lives in several places: your hosting, your database, GitHub. When one falls out of step you get "works for me, broken in production", the slowest kind of bug to find. This keeps them matching and proves it without showing any values.
- **Ask your agent:** "Set up bkit's secrets sync for the services this project uses."
- **Agent steps:** `.bkit/templates.md` § Secrets sync.
- **Fires when:** `scripts/secrets/` is absent.

#### 14. `context-fetch`: let debugging see real errors

- **Line:** When something breaks, the debug workflow can't see your live error reports or logs, so it has to guess from the code. Connect the services you use.
- **Why:** This lets `/bkit-debug` read the actual errors from your error tracker, hosting and database. Without it the agent works from guesses, and real problems stay hidden because nothing brings in the evidence.
- **Ask your agent:** "Connect bkit's debug workflow to the services this project uses."
- **Agent steps:** `.bkit/templates.md` § Context-fetch blocks.
- **Fires when:** `context-fetch-missing` fires.

### Running cost

#### 15. `compaction-window`: summarise long sessions earlier

- **Line:** Long sessions only summarise themselves when they're nearly full, so every step re-reads a huge history, and that re-reading is most of what a run costs. Set an earlier summarise point.
- **Why:** In 456 sessions from one project, re-reading history was most of the cost. A typical request re-read about 228,000 tokens, and only 1 of 323 subagents ever summarised. Re-reading above 300,000 tokens came to 13.6% of total cost.
- **Caution, printed with the tip:** summaries lose some detail. A summarise point set too low can stop agents mid-run (Claude Code ends a subagent that fills back up to the limit right after summarising, three times in a row). 300,000 is a starting value, not yet checked on a real build, and will be updated once it is.
- **Ask your agent:** "Set this project's auto-summarise point to 300,000 tokens."
- **Agent steps:** `.bkit/providers.md` § Context compaction. Claude Code: `"autoCompactWindow": 300000` in `.claude/settings.json`. Codex: `model_auto_compact_token_limit = 300000` in `.codex/config.toml`, above the first `[section]` header, otherwise it silently does nothing.
- **Fires when:** Claude Code host is installed and neither `.claude/settings.json` nor `.claude/settings.local.json` sets `autoCompactWindow`; or Codex host is installed and `.codex/config.toml` has no top-level `model_auto_compact_token_limit`. Never fires on opencode, Cursor or Antigravity, which have no such setting.

#### 16. `mcp-scope`: lock MCP servers to this project

- **Line:** Some of this project's MCP servers can see every project on your account, so agents spend calls working out which one is yours. Lock them to this project.
- **Why:** In one project's sessions, about 130 agent calls were spent only on looking up account and project IDs. When a server is locked to one project, those lookup steps disappear and its calls go straight to the right place.
- **Ask your agent:** "Lock each MCP server in this project to this project, where the service supports it."
- **Agent steps (examples):** lock the URL to an account and project, e.g. `https://mcp.sentry.dev/mcp/<org>/<project>`, `https://mcp.supabase.com/mcp?project_ref=<ref>&read_only=true`, `https://mcp.vercel.com/<team>/<project>`. Apply it in every host's MCP file (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`). Works only for servers in the project's own files, not for claude.ai connectors.
- **Fires when:** an MCP server in any host's MCP file uses a service's unlocked URL, for services known to support locking. The list of known services lives in the check's code, not in the tip text.
- **Live example:** app-gether-life has all three locked in `.mcp.json`, but `.cursor/mcp.json` and `.opencode/opencode.json` still use the unlocked Sentry and Vercel URLs, so this tip would fire there.

#### 17. `claude-connectors`: stop loading claude.ai connectors in this project

- **Line:** Claude Code loads every connector on your claude.ai account in this project (for example email, calendar or file storage) and sends their names with every request, even when unused. If agents here don't use them, switch them off for this project.
- **Why:** In one project the connector names added about 12,000 tokens to every request, roughly 3–4% of total cost: the largest part of the starting load you can remove.
- **What still works:** the connectors keep working in ordinary Claude chats (web and desktop app) and in cloud routines. Only Claude Code sessions in this project stop loading them, in both the terminal and the desktop app. The project's own MCP servers, bkit's tracker server included, are untouched.
- **Ask your agent:** "Check whether agents in this project use any claude.ai connectors. If not, switch them off for this project."
- **Agent steps:** first move anything agents use through a connector onto the project's MCP file (see `mcp-scope`), a context-fetch block or the service's command-line tool. Then add `"disableClaudeAiConnectors": true` to `.claude/settings.json`. One person who wants connectors back sets `false` in their `.claude/settings.local.json`. Compare `/context` before and after. Docs home: new `.bkit/providers.md` § claude.ai connectors.
- **Fires when:** Claude Code host is installed and neither `.claude/settings.json` nor `.claude/settings.local.json` sets `disableClaudeAiConnectors`.

### Nice to have

#### 18. `graphify`: a map of the code

- **Line:** Optional: add graphify to keep an up-to-date map of how your code fits together.
- **Why:** With a map, agents check what already exists before building it again. Without one, agents and reviews work out the structure from scratch each time. That's slower, and it's easy to miss how one change ripples into another part of the code.
- **Ask your agent:** "Set up graphify using bkit's template."
- **Agent steps:** `.bkit/templates.md` § graphify.
- **Fires when:** `scripts/graphify/` is absent.

#### 19. `dependabot-renovate`: automatic updates

- **Line:** Nothing keeps the project's libraries up to date. Add an updater so you get small, safe updates instead of one big risky one later.
- **Why:** An updater opens a small pull request whenever a library you use has a new version. Skip it and updates pile up into one large upgrade that's far more likely to break something.
- **Ask your agent:** "Set up Dependabot or Renovate using bkit's template."
- **Agent steps:** `.bkit/templates.md` § Dependabot and Renovate.
- **Fires when:** `dep-updater-absent` fires.

#### 20. `prettier-tables`: readable table changes

- **Line:** Optional: if your docs have tables, add this so editing one cell doesn't show the whole table as changed.
- **Why:** Changing one cell normally reformats the whole table, so a one-word edit looks like a page of changes and reviewers can't see what actually moved.
- **Ask your agent:** "Add bkit's prettier-tables script."
- **Agent steps:** `.bkit/templates.md` § Prettier tables.
- **Fires when:** `scripts/prettier/bkit-insert-ignore.mjs` is absent.

### Only some setups

#### 21. `cursor-files`: Cursor settings

- **Line:** You use Cursor but haven't added bkit's Cursor settings, so its cloud agents start without the tools they need. Add them.
- **Why:** One file sets the editor's defaults. The others describe the machine Cursor's cloud agents run on. Without them, cloud runs fail on missing tools.
- **Ask your agent:** "Add bkit's Cursor settings files."
- **Agent steps:** `.bkit/templates.md` § Cursor.
- **Fires when:** Cursor host is installed and `.cursor/settings.json` is absent.

#### 22. `launchd`: tokens for apps opened from the Dock

- **Line:** On a Mac, apps opened from the Dock don't see your sign-in tokens, so they start signed out even though the same thing works in the terminal. Add bkit's loader.
- **Why:** The terminal loads your tokens, but apps started from the Dock or Finder skip that step. This one-time setup gives those apps the tokens too.
- **Ask your agent:** "Set up bkit's launchd loader so apps I open from the Dock get my tokens."
- **Agent steps:** `.bkit/templates.md` § Launchd GUI environment.
- **Fires when:** macOS, a desktop-app host is installed (Cursor or opencode), and `scripts/launchd/` is absent. Someone using only Claude Code in the terminal never needs it.

## Not a tip: GitHub Actions notifications (#552)

There's no way to detect it: GitHub doesn't expose a user's notification settings. As a tip, it would show after every workflow forever. Instead it becomes one line in `.bkit/install.md` and one line in the install-time `cloud-router` advisory, which fires when `bkit-cloud.yml` exists, the workflow behind most of the skipped runs:

> bkit's agents comment as you, so every workflow those comments trigger notifies you, even ones that skip. To see only failures: GitHub → Settings → Notifications → System → Actions → "Only notify for failed workflows".

## Test changes

These add to the testing section in the issue body:

- Every tip that reuses an advisory fires exactly when that advisory fires: same fixture, same result. This is what keeps the two from disagreeing.
- Every tip id is either an advisory id or unused by any advisory, so the ids can't collide.
- `ignoreAdvisories` silences the tip and its advisory together.
- `bkit tips` makes no network calls.

## Related bug found while checking tip 1

Five places say the GitHub tracker uses "browser OAuth, no PAT needed": `.bkit/core/engine/checks/after/github.ts:111` and `:136`, `.bkit/core/engine/install/modules/cloud.ts:106`, `.bkit/core/.bkit/install.md:282`, `.bkit/core/.bkit/cloud.md:314`. The shipped GitHub server actually signs in with a token (`.mcp.json` sends `Authorization: Bearer ${BKIT_GH_TOKEN}`), and `.bkit/install.md:121` and `.bkit/.env.example` both say to set one. A user who follows the advisory skips the token, and every tracker call fails. `cloud.ts:106` even contradicts itself within one sentence. Logged in `docs/failures.jsonl` as `github-tracker-advisory-claims-oauth-no-pat`. It isn't part of #543, but tip 1 must not repeat the claim.

## Issue comment — posted 2026-10-14T10:12:08.000Z

**Built: `bkit tips`, plus the GitHub-token wording fix.** All of this is uncommitted in the working tree on `dev`: nothing is staged, committed or pushed. A proposal to change how tips are picked is at the end and still needs a decision.

## 1. The "GitHub needs no token" bug, fixed

Several places told users the GitHub tracker signs in through the browser and needs no token. It doesn't: the shipped GitHub server sends `BKIT_GH_TOKEN` on every call. A user who believed the advisory skipped the token, and every tracker call failed.

Fixed in six places:

- `.bkit/core/engine/checks/after/github.ts`: the `tracker-setup-github` advisory, the `tracker-setup-none` advisory, and the comment above them.
- `.bkit/core/engine/install/modules/cloud.ts`: the cloud setup text, which contradicted itself within one sentence.
- `.bkit/install.md`: the tracker row of the post-install decisions table.
- `.bkit/cloud.md` § MCP issue-tracker integration. This one wasn't in the earlier list: it said both tracker servers sign in through the browser, but only Linear does.
- `.bkit/cloud.md`, line 314.

Both the core copy and the installed mirror of each doc were changed.

## 2. `bkit tips`: how it works today

```
bkit tips        # the top three
bkit tips --all  # every tip that applies
```

1. bkit walks the 22 tips in one fixed order: connecting things first, then code quality, delivery, running cost, nice-to-haves, and setups only some people have.
2. For each tip it checks local files, settings and environment. It never uses the network. A tip applies only if that thing isn't set up yet.
3. It drops tips silenced in `package.json` `bkit.ignoreAdvisories`.
4. It prints the first three, then "N more: `bkit tips --all`" and a pointer to `.bkit/advisories.md` § Setup tips. If nothing is missing it prints nothing. It never fails.

**At the end of each workflow:** design, plan, build, debug and ship each have a new numbered step, "Collect setup tips", just before "Final return". It runs `"{BKIT}" tips` and keeps the output as `{SETUP_TIPS}`. Final return then appends it under a `Setup tips` heading, unless it's empty.

**In `.bkit/advisories.md` and the install output:** `bkit install`, `check` and `doctor` now end with a "Setup tips" section. It lists every tip that applies, with its id, its line, why, caution, a sentence to ask your agent, and the agent's steps. This replaces the old blanket "Templates (adopt, do not skip)" line.

**One check per gap:** where an advisory already detects the gap, the tip calls that advisory's own check, so the two can't disagree:

<!-- prettier-ignore -->
| Tip | Advisory it reuses |
| --- | --- |
| `tracker` | `tracker-setup-none` |
| `gh-mcp` | `gh-mcp-token-unset-shell`, `gh-mcp-token-empty-shell` |
| `bkit-env` | `mcp-env-missing-dotenv`, `mcp-env-blank-key-*` |
| `direnv` | `mcp-env-direnv-missing`, `mcp-env-direnv-not-allowed` |
| `context-fetch` | `context-fetch-missing` |
| `dependabot-renovate` | `dep-updater-absent` |

To make that possible, the GitHub-token check is now one shared function, `detectGhMcpToken` in `checks/after/auth.ts`, used by both the advisory and the tip.

**Turning tips off:** tip ids are short names (`tracker`, `serena`, …) and never clash with an advisory id. A tip can reuse several advisories, so it can't simply take one advisory's id. Putting either the tip's id or a reused advisory's id in `bkit.ignoreAdvisories` silences the tip and those advisories together, and both show in the "suppressed" list. Blockers still can't be silenced.

**Wording changes from the catalogue comment above:**

- The direnv tip shows only once `.bkit/.env` exists. Testing on an empty repo, it said "the file looks right" when there was no file.
- The cloud tip covers all three cloud setups. For Cursor it checks `.cursor/environment.json` and `.cursor/Dockerfile`.
- The Cursor tip covers only `.cursor/settings.json`, the editor's format-on-save and extension settings. Its text now says that.
- The sample sizes ("456 sessions", "about 130 calls") were left out of the shipped text. The repo rule is that shipped text describes how things work now, not past measurements. Each "why" still says what goes wrong.

**Seen on real repos:**

- bkit: 2 tips (summarise long sessions earlier; switch off claude.ai connectors).
- app-gether-life: 1 tip (lock MCP servers to the project). Its `.cursor/mcp.json` and `.opencode/opencode.json` still use unlocked Sentry and Vercel URLs.
- An empty repo with Claude Code installed: 14 tips; it shows the top 3.

## 3. Docs changed

- `.bkit/install.md`:
  - new § Setup tips
  - the `ignoreAdvisories` "Coverage" row now includes tip ids and the advisories they reuse
  - the install and upgrade prompts now tell the agent to work through Setup tips
  - one line on GitHub Actions notifications (#552)
- `.bkit/providers.md`: new § MCP project scope and § claude.ai connectors. The scope section lists the locked URL formats confirmed in app-gether-life.
- `.bkit/workflows.md`: each workflow's close row mentions the tips step.
- `.bkit/README.md`: `bkit tips` added to the command list.
- The `cloud-router` advisory now carries the notifications line.

## 4. Files

- **New:**
  - `.bkit/core/engine/checks/tips/catalogue.ts`: the 22 tips and their order
  - `.bkit/core/engine/checks/tips/detect.ts`: the local checks
  - `.bkit/core/engine/checks/tips/index.ts`: collecting, silencing and printing
  - `.bkit/core/engine/commands/tips.ts`
  - `.bkit/core/engine/install/hosts.ts`: the installed-tools check, moved out of `upgrade.ts` so tips can use it without importing a command
  - tests next to each
- **Changed:** `cli.ts`, `checks/after/index.ts`, `checks/after/auth.ts`, `checks/after/github.ts`, `install/modules/cloud.ts`, `commands/install/install.ts`, `commands/install/doctor.ts`, `commands/install/upgrade.ts`, the five workflow files, and the docs above.

## 5. Checks run

- Typecheck passes.
- 720 tests in the touched areas pass.
- The wider run across `checks`, `install`, `commands` and `audits` had 2 failures, both from another agent's unfinished work in the same tree: the new `bkit-readguard.cjs` hook files, and an edit to `.bkit/core/.agents/rules.md`.
- `slop:delta` passes (no net-new findings).
- `lint:prose` passes.
- Prettier is clean on every touched file.

New tests cover:

- **Catalogue:** every tip has all its text; tip ids are unique and never clash with an advisory id; every reused advisory id is one a check actually emits; every `§ Section` pointer in a tip's steps matches a real heading.
- **Detection:** each tip that reuses an advisory goes on and off exactly with it. Host-specific tips stay quiet without their host. A renamed `bkit.ciWorkflow` is followed. Codex's compaction key counts only at the top of the file, above any `[section]` header.
- **Silencing and printing:** the cap of 3 and `--all`; silencing by either id; blockers never dropped; the checklist and `advisories.md` show the same fields.
- **CLI and workflows:** `--all` is accepted only by `tips`. Each workflow runs the tips step right before Final return, and Final return appends `{SETUP_TIPS}`.

## 6. Still to do before committing

- Run `bkit upgrade` to regenerate each tool's copy of the five workflows. Until then `bkit check` reports them as out of date. I didn't run it because other agents have unfinished changes in the same tree, and the upgrade would copy those out too.
- `dist/` is not rebuilt. That happens at release.

## 7. Proposal, not built: one tip per run, picked for that workflow

**The problem:** every workflow shows the same three tips until they're fixed. One feature is five runs, so that's 15 tips per feature, almost all repeats, and people stop reading text that never changes. The tips often don't fit the moment either: a Vale tip after `/bkit-debug` is noise.

**Suggested:** each workflow passes its name (`bkit tips --workflow=debug`) and gets **one** tip, chosen in this order:

1. **Connection tips first, in every workflow:** tracker, GitHub token, `.bkit/.env`, direnv. Until these work, nothing else helps much.
2. **Then the first missing tip that matters for this workflow:**

<!-- prettier-ignore -->
| Workflow | Tips that matter there |
| --- | --- |
| design | Serena, graphify, Vale, prettier-tables, compaction, MCP scope, connectors |
| plan | same as design |
| build | Serena, Husky, Prettier, slop-scan, lint-staged, CI workflow, compaction |
| debug | context-fetch, MCP scope, secrets-sync |
| ship | CI workflow, cloud, Dependabot/Renovate, secrets-sync |

3. **Then anything else that's missing**, in the existing order.

It prints the one tip and "N more: `bkit tips --all`". Running `bkit tips` yourself still shows the top three.

The tips then change as you move through a feature without bkit remembering anything: design shows Serena, build shows Husky, debug shows context-fetch, ship shows the CI workflow. Rotating through tips by remembering which were shown is **not** suggested: it needs a state file that goes stale or gets lost between computers and cloud sessions.

Building it means a `workflows` list on each tip, a `--workflow` flag, the five workflow steps passing their name, and tests. Waiting on a yes or no.

## Issue comment — posted 2026-10-14T10:41:20.000Z

**Update: one tip per workflow run, chosen for that workflow, is now built.** This completes the proposal in section 7 of the previous comment. Everything is still uncommitted in the working tree on `dev`: nothing is staged, committed or pushed.

## 1. How a tip is picked

Each workflow's "Collect setup tips" step now runs `"{BKIT}" tips --workflow=<its name>`. The order is:

1. **The four connection tips come first in every workflow:** tracker, GitHub token, `.bkit/.env`, direnv. They lead until they're fixed, because nothing else helps much before then.
2. **Next, the first missing tip tagged for this workflow**, in list order.
3. **Then anything else missing**, in list order.

It prints **one** tip, then how many more there are. Typing `bkit tips` yourself still prints the top three, and `bkit tips --all` prints every one.

Which tips each workflow puts first (each tip now carries a `workflows` list in `catalogue.ts`):

<!-- prettier-ignore -->
| Workflow | Tips tagged for it, in order |
| --- | --- |
| design | Serena, Vale, compaction, MCP scope, connectors, graphify, prettier-tables |
| plan | same as design |
| build | Serena, CI workflow, Husky, Prettier, slop-scan, lint-staged, compaction |
| debug | context-fetch, secrets-sync, MCP scope |
| ship | CI workflow, cloud, secrets-sync, Dependabot/Renovate |

Cursor settings and launchd belong to no workflow; they only show after everything else.

**One reorder:** context-fetch now sits above secrets-sync in the list. Before that, `/bkit-debug` picked "keep passwords the same everywhere" over "let debugging see real errors", because both are tagged for debug and secrets-sync came first.

Seen on a fresh repo, once the tracker question is answered:

<!-- prettier-ignore -->
| Workflow | Tip shown |
| --- | --- |
| design | Let agents look code up directly (Serena) |
| build | Let agents look code up directly (Serena) |
| debug | Let debugging see real errors |
| ship | Automatic checks on every change |

## 2. How it looks at the end of a run

The workflow adds a `## Setup Tips` heading. That matches the summaries, which all use `# <Workflow> Summary` and then `##` for each section. Under the heading, `--workflow` prints the tip as plain markdown paragraphs: no intro line, no number, no indentation. Real output from `/bkit-debug`:

```
## Setup Tips

**Let debugging see real errors.** When something breaks, the debug workflow can't see your live error reports or logs, so it has to guess from the code. Connect the services you use.

Ask your agent: "Copy the blocks for the services this project uses from .bkit/templates/context/ into .agents/context.md, below the `<!-- bkit:end -->` line, then tell me which tokens to add to .bkit/.env."

12 more: `bkit tips --all`. Details for every tip: .bkit/advisories.md § Setup tips (refreshed by `bkit check`).
```

Typing `bkit tips` or `bkit tips --all` in a terminal keeps the intro line and a numbered, indented list.

## 3. The agent instructions now name exact files and commands

Each tip's "Ask your agent" sentence used to be vague. Context-fetch, for example, said "connect the services this project uses", which never mentions `.agents/context.md`. All 22 now say exactly what to copy where and what to run. Some examples:

- **Husky:** run `pnpm add -D husky`, add `"prepare": "husky"` to the package.json scripts, copy `.bkit/templates/.husky/pre-commit` and `.bkit/templates/.husky/pre-push` to `.husky/`, run `chmod +x .husky/pre-commit .husky/pre-push`.
- **CI workflow:** copy `.bkit/templates/.github/workflows/bkit-ci.yml` to `.github/workflows/bkit-ci.yml`, replace `main` and `{{NODE_VERSION}}`, and add the `typecheck`, `lint`, `format:check`, `lint:prose`, `slop:delta` and `test` scripts.
- **Serena:** run `brew install uv` and `uv tool install -p 3.13 serena-agent`, copy `.bkit/templates/.serena/project.yml` and `.bkit/templates/scripts/serena/`, then add the server from `scripts/serena/bkit-serena.mcp.json` to `.mcp.json`.
- **Summarise sessions earlier:** add `"autoCompactWindow": 300000` to `.claude/settings.json`; for Codex, add `model_auto_compact_token_limit = 300000` at the top of `.codex/config.toml`.
- **Tracker:** re-run `bkit install` with your tool flags plus `--tracker=github`, or set `"issueTracker": "none"` under `bkit` in package.json.

The install commands leave out version numbers on purpose. The pinned versions stay in `.bkit/templates.md`, so there's one place to update them.

## 4. Code and docs changed in this round

- `checks/tips/catalogue.ts`: a `workflows` list on each tip, the rewritten agent instructions, and context-fetch moved above secrets-sync.
- `checks/tips/index.ts`: chooses the order for a workflow, prints one tip as markdown when a workflow name is passed, and keeps the numbered list for the terminal.
- `commands/tips.ts` and `cli.ts`: the new `--workflow=design|plan|build|debug|ship` flag. Any other name is refused. The help text is updated.
- The five workflow files: the tips step passes the workflow's name, and Final return appends the tip under `## Setup Tips`.
- `.bkit/install.md` § Setup tips: describes the per-workflow order. `.bkit/workflows.md`: each workflow's close row says it appends one tip under `## Setup Tips`. Both the core copy and the mirror were changed.

**A startup-loop note:** the tips code imports only the *type* of the workflow-name list from `cli.ts` and writes the five names out itself. Importing the list itself would make `cli.ts` and the tips code load each other at startup. A test checks that the two lists stay identical.

## 5. Checks run

- Typecheck passes. Prettier is clean.
- 504 tests across tips, the CLI, the workflow files and the advisory engine pass.
- `slop:delta` and `lint:prose` passed after the main change. The later edits only touched tip text and tests.

New tests cover:

- **Tagging:** the connection tips are tagged for all five workflows, and every workflow has at least one tip of its own.
- **First tip per workflow,** once the connection tips are done: design, plan and build lead with Serena, debug with context-fetch, ship with the CI workflow.
- **Order and output:** each workflow's own tips come first, the rest keep list order; one tip with `--workflow`; the exact markdown layout for a workflow; the numbered list with `--all`.
- **Template paths:** every `.bkit/templates/…` path named in an agent instruction exists.
- **CLI:** `--workflow=debug` is accepted, an unknown workflow name is refused, and plain `bkit tips` has no workflow set.

## 6. Still to do before committing

- Run `bkit upgrade` to regenerate each tool's copy of the five workflows. Until then `bkit check` reports them as out of date.
- `dist/` is not rebuilt. That happens at release.

## 7. Bug found, not fixed: the tracker command doesn't work as written

`bkit install --tracker=github` on its own is refused with "requires at least one module flag". It needs a tool flag too, such as `bkit install --claude --tracker=github`. I checked by running it. Three places still tell users to run it without one:

- the `tracker-setup-none` advisory (`.bkit/core/engine/checks/after/github.ts`)
- the `cloud-router-none` advisory (same file: `pnpm bkit install --auto=claude --tracker=github`, which still needs checking)
- `.bkit/install.md` § Optional post-install decisions, "How to decide" step 2

The new tracker tip already gives the working form. Fixing the other three is waiting on a yes.

## Issue comment — posted 2026-10-18T23:14:47.000Z

## Follow-up: tips at the end of audits and ledger updates (fbac7f8e)

Setup tips now also show at the end of the agents people run by hand, not just at the end of the five phase workflows. It's the same spot where those agents already ask "Would you like me to explain this in plain English?".

**Which agents**

<!-- prettier-ignore -->
| Agent | Runs | Tips it puts first |
| --- | --- | --- |
| `@bkit-audit-generate` | `bkit tips --workflow=audit` | Serena, CI workflow, graphify, dependency updater, Trivy |
| `@bkit-utility-update-roadmap`, `-decisions`, `-deferrals`, `-failures`, `-knowledge` | `bkit tips --workflow=utility` | Serena |

The tracker, GitHub token, `.bkit/.env` and direnv tips still come first everywhere until they're fixed, same as in the phase workflows. Each agent prints one tip under `## bkit Tips`, and the plain-English question stays the very last line.

**What's deliberately different from the phase workflows**

- **No star line.** People often run these agents one after another, for example the four `.jsonl` updaters in a row. With the star line, that would ask for a GitHub star four times. Bare `bkit tips` and the phase workflows still show it.
- **`@bkit-utility-update-documentation` shows no tip.** It has no shell access, so it can't run `bkit tips`. Giving it shell access just to print a tip isn't worth it.

**How it's built**

- `bkit tips --workflow=` now accepts `audit` and `utility` alongside `design|plan|build|debug|ship` (`TIPS_CONTEXTS` in `.bkit/core/engine/cli.ts`). Any other name still exits 1.
- The catalogue (`.bkit/core/engine/checks/tips/catalogue.ts`) tags tips with the new names. `EVERY_CONTEXT` replaces `ALL_WORKFLOWS` on the four comms tips.
- `starShownIn()` in `.bkit/core/engine/checks/tips/index.ts` decides whether the star line prints.
- The three `workflow-setup-tips-*` clauses in `.bkit/wording.md` now cover agent prompts as well as workflows, so the wording test catches drift in the agent copies too.
- Documented in `.bkit/install.md` § Setup tips, `.bkit/workflows.md` § Audits and `CHANGELOG.md`.

**Checked:** typecheck, lint, format, prose lint and slop delta are clean. All 5657 unit tests pass and `bkit check` shows no drift. I also ran the built CLI live: `--workflow=audit` and `--workflow=utility` print the tip with no star line, `--workflow=build` still ends with it, and `--workflow=bogus` exits 1 and lists the valid names.

## Issue comment — posted 2026-10-20T03:41:42.000Z

## Follow-up: shorter `## bkit Tips` that says how to silence it (cc39c3e4)

The tips section at the end of a workflow, an audit or a ledger update is now shorter, and its last line tells the person exactly how to switch it off.

**What it looks like now**

```
**Stop loading claude.ai connectors in this project.** Claude Code loads every connector … Ask your agent: "Check whether agents in this project use any claude.ai connectors. …"

Do you like bkit? Then give it a star at https://github.com/cbartens/bkit!

Want to silence these tips? Ask your agent to "add `claude-connectors` and `bkit-star` to `bkit.ignoreAdvisories` in package.json".
```

**What changed**

- Each tip is one paragraph: title, what goes wrong, what to ask your agent (and any caution) run together.
- The "N more: `bkit tips --all`" and "Details for every tip" lines are gone from this section. Plain `bkit tips` and `bkit tips --all` in the terminal still print them.
- The last line names the ids of what was just shown, so the agent knows exactly what to add. Audits and ledger updates never show the star line, so there it reads "Want to silence this tip?" and names only the tip.
- The id that silences the star line is now `bkit-star`. The older `star` still works, so repos that already set it keep the line off.

Committed on `dev`; ships in the next release.

## Issue comment — posted 2026-10-27T02:13:53.000Z

**Tip false-positive: checks ran against an empty worktree, not the integration branch**

**What we saw.** A ship run's close printed the `ci-workflow` tip ("Automatic checks on every change") even though this repo has `.github/workflows/bkit-ci.yml` (`bkit.testing.ciWorkflow` = `bkit-ci.yml`). At the repo root `bkit tips` does not fire it, so the tip was not about this repo's adopted state.

**Root cause.** Every tip's `fires(cwd)` was evaluated against the calling directory. A workflow runs in its worktree (`.worktrees/{FID}`), and that worktree was empty — it held only `tmp/`, with no `.github/`, `package.json` or `.git` at all. Against an empty directory every "file is missing" check reads true, so the tip fired. That worktree was left broken by the main checkout being set `core.bare=true` (open failure `main-checkout-left-core-bare-true` in `docs/failures.jsonl`); the bare state was restored with `git config --local --unset core.bare`.

**Decision (maintainer).**
- All tip checks run against the **main checkout** — the tree the integration branch (`dev`) is checked out in — never the calling worktree. A worktree that does not carry `dev` properly is its own issue and must not change what a tip says.
- **Fail-safe:** when no checkout is found (the base holds neither `.git` nor `package.json`), no tip fires and the star line is hidden — printing nothing beats printing a wrong gap.

**Change (landed on `dev`).**
- `checks/tips/index.ts`: new `tipsBase(cwd)` resolves the main checkout from `git rev-parse --path-format=absolute --git-common-dir` (dirname), falls back to `cwd` outside git, and returns `null` for a directory with nothing to check. `collectTips` and `dropTipSilencedAdvisories` read it; `null` yields no tips and no star line.
- `checks/tips/catalogue.ts`: header note that `fires` receives the main checkout.
- Tests (`checks/tips/index.test.ts`): `tipsBase` resolves a worktree to its main checkout and a nested dir to the repo root, and is `null` for a bare directory; `collectTips` fires nothing and hides the star when there is no checkout.

**Interpretation to confirm.** I used the main checkout's *working tree* rather than the literal `dev` ref, because half the tips read gitignored local setup files (`.bkit/.env`, `.mcp.json`, `.claude/settings.json`) that exist only in the working tree, and it matches the engine's existing `readBkitConfig(mainRoot)` convention. If you want the literal `dev` tree instead, say so.

**Verification.** Full suite green (`pnpm vitest run`: 7854 passed, 1 skipped). From `.worktrees/700-session-start-nudge` (empty) `bkit tips --workflow=ship` now prints the same tip as the repo root; from an empty directory outside any repo it prints nothing.

## Issue comment — posted 2026-10-28T05:33:01.000Z

## Review of the landed work (28 Oct 2026)

Code review of #543 on `dev`: `cc39c3e4a`, `132952ea8` and `7f43f8de6`. I checked them against `dev` at `8e73232bf`, together with #662 and #702.

### Finding (not fixed yet)

1. **LOW: tips disappear in a bare repo that has linked worktrees** (`.bkit/core/engine/checks/tips/index.ts:30`).
   - The code that finds the main checkout returns the bare repo's parent folder instead. The reviewer reproduced this.
   - So the tips and the star line silently vanish. Or, if that parent folder has its own `package.json`, they read the wrong one.
   - A normal clone whose `core.bare` was flipped to `true` resolves correctly, also reproduced.
   - Untested: repos set up with `--separate-git-dir` and submodules. The reviewer expects them to break the same way, but that's reasoning, not a test.

The `bkit-env` tip's wording problem that `132952ea8` created is on #702.

The summary for this whole review round is on #551.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-10-28T06:38:19.000Z

### Review fixes: done

Both #543 findings are fixed on the local branch `review-fixes-deepseek`, which is **not yet pushed**.

- **Tips work when the main repo is bare** (`49324bf6c`). With a bare repo plus linked worktrees, `tipsBase` read the bare repo's parent folder, so tips showed nothing or read an unrelated `package.json`. It now uses the main checkout only when git there resolves to the same repository; otherwise it uses the worktree's own top folder. A normal clone whose `core.bare` flag has flipped still resolves to the main checkout.
- **The `bkit-env` tip gives advice that can help** (`d13ca6c41`). It said to copy the main checkout's `.bkit/.env`, but it only fires when that very file is missing or blank. It now says to copy `.bkit/.env.example` and fill in the values.

**Checks:** a new test for each fix, each seen failing first; the full gate on the branch is green.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-11-02T02:19:19.000Z

## Follow-up: a tip that asks projects to send their friction to bkit (1f3191756)

A new tip, `share-friction`, asks a project using bkit to send its `.bkit/friction.jsonl` and `.bkit/stats.md` to bkit as one new issue. Unlike every other tip, it doesn't point at something missing from the setup. It exists because friction from outside users never reaches us today: `pnpm harvest` only reads the repos on this machine.

**What the person sees**

> **Tell bkit what slowed you down.** Your workflows have noted problems with bkit itself that its makers never see. Send them, with your stats, as one issue on bkit's issue page. Caution: bkit's issue page is public. Your agent removes project names, paths and links first, and shows you the exact text before anything is posted.

The text they paste to their agent points at a ready-made block in `.bkit/README.md` § Share friction with bkit. That block walks the agent through it in one go:

1. Run `bkit stats` to refresh `.bkit/stats.md`.
2. List the entries not shared yet with a ready-made `jq` command. It keeps the newest row of each entry, keeps only `OPEN` entries that aren't `consumer` scope (those are about the project, not bkit), and drops `repo`, `references` and every other field bkit doesn't need.
3. Replace project, company and people names, issue numbers, links, hostnames and file paths outside bkit's folders with `<redacted>`, and delete any secrets. An entry that still gives the project away is left out.
4. Write the issue to `tmp/bkit-friction-report.md`, with the title `Friction report: {N} entries from bkit {version}`. The body stays under 60,000 characters, because the issue page rejects anything over 65,536.
5. Show the person the full title and body. Post only after they say yes.
6. Post with the GitHub MCP tool, or `gh` if that isn't set up. If neither works, hand the person the file to paste in themselves.
7. Mark each entry as shared.
8. Report what was sent and what was left out.

**How it stops repeating**

After posting, the agent adds a new row for each entry with `status: "TRIAGED"` and the issue link in `references`. `.bkit/jsonl.md` already defines that status as "looked at, outcome known, not fixed", and a project is allowed to add rows to that file. The tip only fires on `OPEN` entries, so it comes back only when new friction arrives. A failure that happens again after it was shared stays `TRIAGED` (only `CLOSED` reopens), so it doesn't ask twice. No new state file was needed.

**Where it sits and when it fires**

- Last among the nice-to-have tips, with no workflow list. `bkit tips` prints only the top three, so a person sees it once their real setup tips are done.
- Never in bkit's own repo: it checks for the `@cbartens/bkit` package name. Our other repos that the harvest already reads will show it, so each of them needs `share-friction` in `bkit.advisories.ignore`.

**How it's built**

- `hasUnsharedFriction()` in `.bkit/core/engine/checks/tips/detect.ts`, using the ledger's own `parse` and `fold`.
- The tip entry in `.bkit/core/engine/checks/tips/catalogue.ts`.
- Three detection tests in `catalogue.test.ts`: it fires on an open non-consumer entry; it stops once every entry is `TRIAGED` and comes back for a new one; it stays quiet in bkit's own repo.
- `.bkit/README.md` § Share friction with bkit, checked against `.bkit/authoring.md`. Also updated: the `.agents/docs.md` index row and `CHANGELOG.md`.

**Checked:** the 117 tip tests and the 738 `checks/` tests pass, along with the typecheck, Prettier and `bkit check`. I ran the built CLI against a throwaway project with one friction row: the tip fires there and stays off here. The paste block itself hasn't been tried end to end against the real issue page yet.

Committed on `dev`, not pushed; ships in the next release.

## Issue comment — posted 2026-11-24T06:43:02.000Z

2026-11-24 · Tracker organisation

Filed as a **Task** under [#754](https://github.com/cbartens/bkit/issues/754) in [v6.1](https://github.com/cbartens/bkit/milestone/16).

Former parent: [#757](https://github.com/cbartens/bkit/issues/757).

Status: Done · Priority: Medium · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:34:13.000Z

2026-11-25 · Aligned this description with the well-defined change headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->

## Issue comment — posted 2026-11-25T02:49:13.000Z

Filed under [Workflows phases, delegation and decisions](https://github.com/cbartens/bkit/issues/750). The previous Area was [#754](https://github.com/cbartens/bkit/issues/754).

[Area ownership decisions and research](https://github.com/cbartens/bkit/issues/1095#issuecomment-7151197033).

<!-- shipped-ownership-decision-20261125 -->

## Issue comment — posted 2026-12-18T06:49:06.000Z

Reopening and moving to `v6.4` under [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283).

### Remaining five-host parity gaps on `dev`

Three setup tips in `.bkit/core/engine/checks/tips/catalogue.ts` still hardcode Claude or Claude/Cursor paths instead of covering all five installed hosts:

- **`tracker` tip (`:370`):** `ask` hardcodes `adds the tracker server to .mcp.json` (Claude-only wording; should reflect installed hosts' MCP files).
- **`gh-mcp` tip (`:382-388`):** `ask` names `.mcp.json`, `steps` names `.mcp.json` / `.cursor/mcp.json`, and `fires` relies on `hasGithubMcpServer(cwd)` (which still checks only `.mcp.json` and `.cursor/mcp.json` — coordinate with reopened [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041) item 3 so OpenCode, Codex, and Antigravity are covered).
- **`bkit-output-json` tip (`:818`):** `steps` names `Files: .claude/hooks/` only (misses `.cursor/hooks/`, `.codex/hooks/`, `.opencode/plugin/`, and `.agents/plugins/bkit/hooks/`).

Routed to `next:plan` to bring all setup tips to five-host parity.

## Issue comment — posted 2026-12-18T23:38:14.000Z

## Scope revision (owner, 2026-12-19)

Per the owner's re-check on [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283#issuecomment-7856284579), expanding the reopen scope to close the matching code gap alongside the tip wording:

### Changed items
- **Keep all three `catalogue.ts` tip wording/detection fixes:** `tracker` (`:370`), `gh-mcp` (`:382-388`, coordinated with [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041) item 3), and `bkit-output-json` (`:818`).
- **Add `OUTPUT_READER_DIRS` in `.bkit/core/engine/checks/tips/detect.ts:766`:** today `OUTPUT_READER_DIRS` scans only `[".claude/hooks", ".husky", ".github/workflows", "scripts"]`, leaving `readsBkitText` Claude-only in code even after updating the prose in `catalogue.ts:818`. Expand `OUTPUT_READER_DIRS` (and its tests in `detect.test.ts`) to scan all five hosts' hook directories: `.claude/hooks`, `.cursor/hooks`, `.codex/hooks`, `.opencode/plugin`, and `.agents/plugins/bkit/hooks`.

Please review this revision.
