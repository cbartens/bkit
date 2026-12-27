## Full manager prompt · 25 December 2026 · one paste per host

Open your host, follow its start steps and paste its one block. Each block is complete, so there is no separate host block any more.

<!-- prettier-ignore -->
| Host | Prompt | State |
| --- | --- | --- |
| Claude | [Claude prompt](https://github.com/cbartens/bkit/issues/260#issuecomment-8065447191) | This exact text has not run yet. Phone access flag not yet run from a phone |
| Codex | [Codex prompt](https://github.com/cbartens/bkit/issues/260#issuecomment-8065448044) | This exact text has not run yet. Phone access step not yet run from a phone |
| Antigravity | [Antigravity prompt](https://github.com/cbartens/bkit/issues/260#issuecomment-8065448747) | This exact text has not run yet. Type `/swarm` by hand first. Phone access flag not yet run from a phone |
| OpenCode | [OpenCode prompt](https://github.com/cbartens/bkit/issues/260#issuecomment-8065449398) | No full managed run tested on this host. Phone access step not yet run from a phone |
| Cursor (Grok Build) | [Cursor prompt](https://github.com/cbartens/bkit/issues/260#issuecomment-8065450116) | No managed run proven on this host. Phone access step not yet run from a phone |

**Needs § Manager Rules:** The prompt points to `.agents/rules.md` § Manager Rules instead of repeating it. That section is on local `dev` from `abf000cb2` and in no release yet. In a repo without it the manager stops at once, so use the [older prompt](https://github.com/cbartens/bkit/issues/260#issuecomment-8016474784) there.

### What changed since the previous prompt

- **Plan review:** The build holds for the owner only when the run's saved plan `ask` is true; otherwise the plan is recorded as unreviewed and the build continues. Under `Publish: remote`, landing goes through `/bkit-ship`, which reports every open assumed acceptance and never asks. Under `Publish: local`, the manager reports them and never asks ([#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335)).
- **Phone access:** Claude and Antigravity start with `--remote-control`; Cursor and OpenCode have a new start step. Codex: phone access only through the desktop app ([request](https://github.com/cbartens/bkit/issues/260#issuecomment-8033043630)).
- **After compaction:** The manager re-reads this prompt from `{RUN_DIR}/prompt.md` ([request](https://github.com/cbartens/bkit/issues/260#issuecomment-8048771627)).
- **Claude CLI quota:** The manager reads its own usage ([request](https://github.com/cbartens/bkit/issues/260#issuecomment-8050015882)).

### What was removed

- The two § Decisions and worker pauses, step 4 lines for a `build.plan` point with `ask: false` and for a `/bkit-ship` worker asking to confirm assumed items.
- The `v6.4` releases row for [#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335).

Each prompt is 8,709 to 9,125 words long.

### Not tested yet

- Every action marked `(probe)`, including how the manager recognises that `/swarm` is active.
- The Antigravity watchdog reminder, and the owner prompt in the Antigravity desktop app.
- Whether a pasted Codex prompt becomes an attachment. Its start steps cover that case.
- Phone access has not been run from a phone on any host.

### What to change in this prompt as releases ship

<!-- prettier-ignore -->
| Once done | Prompt section | Change | Driven by |
| --- | --- | --- | --- |
| `v6.4` | § Workarounds (owner-answer command text, Claude only) | Remove once no checkout carries a broad local `permissions.ask` row. The shipped rows match only the real command. | [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) |
| `v6.4` | Cursor prompt, § Host tools (`Owner answers`) | Let the desktop app use the owner's prompt, if its live check passes. | [#1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop](https://github.com/cbartens/bkit/issues/1289) |
| `v6.4` | § Workarounds (early effort raise), § Unsticking a worker | Remove the early raise, and align manager raises with the engine's automatic ones. | [#1192 — Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192) |
| `v6.4` | § Opening round, § Decisions and worker pauses | Drop failure recovery for unanswered questions once unattended runs wait cleanly. | [#1211 — Unattended runs wait on open questions instead of failing](https://github.com/cbartens/bkit/issues/1211) |
| `v6.4` | § Findings, convergence and unsticking | Simplify fix-loop routing once one engine command decides each round. | [#1000 — Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000), [#1013 — Tests in workflows: engine reads the verdict and routes the round](https://github.com/cbartens/bkit/issues/1013) |
| `v6.4` | § Workarounds | Remove each of these whose engine fix lands: migration-branch lock wrapper, workspace prebuild, `decisions check` exit 6, all-ignored lint gate, takeover missing verifier reason. | Engine fixes filed from this thread |
| `v6.5` | § Review and land (steps 6-10), § Push | Land code through `/bkit-ship` in local or remote mode, and remove the hand-run squash steps. | [#924 — Feature: Let every workflow land on local dev without pushing](https://github.com/cbartens/bkit/issues/924), [#938 — Ship and debug in local mode](https://github.com/cbartens/bkit/issues/938), [#939 — Batch push support](https://github.com/cbartens/bkit/issues/939) |
| `v6.5` | § Route and start workers (steps 8 and 10), § Workarounds (local-only sync, `publish=false` limits) | Remove the manual `git merge dev --no-edit`, the stop before `bkit branches land`, the `handover --push` ban and the `bkit branches sync` workaround. | [#936 — Publish mode and local start base](https://github.com/cbartens/bkit/issues/936), [#937 — Local landing target with design / plan local close](https://github.com/cbartens/bkit/issues/937), [#1009 — Plan runs without its design when local dev is behind origin/dev](https://github.com/cbartens/bkit/issues/1009) |
| `v6.5` | § Findings, convergence and unsticking | Drop manual checks that a code step changed code. | [#1067 — Engine writes the fix strategy and checks that code steps changed code](https://github.com/cbartens/bkit/issues/1067) |
| `v6.5` | § Decisions and worker pauses (step 4) | Record the manager's own answers as the manager's instead of `--by=headless`. Drop the routing text once each question prints [who may answer it and the command](https://github.com/cbartens/bkit/issues/1300#issuecomment-8021848794). | [#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300) |
| `v6.5` | § Recovery cases (recorded red test) | Remove the manual replay on older code once the standard build proves it. | [#927 — Build and debug: prove a passing planned test red on older code](https://github.com/cbartens/bkit/issues/927) |
| `v6.5` | § Review and land (step 1) | Drop manual checks for weakened tests. | [#1025 — Build and debug: a fix cannot go green by weakening a test](https://github.com/cbartens/bkit/issues/1025) |
| `v6.5` | § Workarounds (`Progress:`), § Reports and finish, § Decisions and worker pauses (`bkit:question`) | Read progress from the engine and labels, and drop the manual label. | [#945 — Print a show-this instruction with every progress line](https://github.com/cbartens/bkit/issues/945), [#948 — Show step progress and open questions as tracker labels](https://github.com/cbartens/bkit/issues/948) |
| `v6.5` | § Review and land (step 9), § Watch and recover context (step 3) | Drop manual board moves. | [#1139 — Define project board lanes and close issues as Done on bkit:merged](https://github.com/cbartens/bkit/issues/1139) |
| `v6.5` | § Quota, § Host tools (`Read quota`) | Use the engine's quota reader. | [#1200 — Feature: Record workflow quota, token usage and cost across hosts](https://github.com/cbartens/bkit/issues/1200), [#1201 — Record live subscription quota and usage on every workflow run](https://github.com/cbartens/bkit/issues/1201) |
| `v6.5` | § Workarounds (process inspection) | Remove once the shell guard enforces it. | [#1219 — Shell guard lets agents print other processes' command lines](https://github.com/cbartens/bkit/issues/1219) |
| `v6.5` | § Opening round (step 5) | Hand `next:*` reassessment to the engine. | [#1264 — Reassess the next workflow when tracker evidence changes](https://github.com/cbartens/bkit/issues/1264) |
| `v6.5` | § Set up the run (step 5) | Update the `active` path if the outbox folders are renamed. | [#1145 — Rename the outbox's shared folders to short, grouped names](https://github.com/cbartens/bkit/issues/1145) |
| `v6.5` | § Reports and finish (step 2) | Use cleaned `bkit stats` counts. | [#1203 — Workflow stats miscount repeats, mix flaky tests and go stale](https://github.com/cbartens/bkit/issues/1203) |
| `v7` | Entire prompt | Retire this copy-paste prompt for `/bkit-manage`, rendered per host. Move the 20-minute helper timer and exit-75 re-entry into workflow headers or the engine. | [#1073 — Prepare and install /bkit-manage across all five hosts](https://github.com/cbartens/bkit/issues/1073) |
| `v7` | § Set up the run (step 2) | Drop "when available" from `bkit tips --workflow=manage`. | [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279) |
| `v7` | § Watch and recover context (steps 4-5) | Hand over to a fresh manager chat when this one is compacted too often. | [#1301 — Warn and hand over when the manager chat is compacted too often](https://github.com/cbartens/bkit/issues/1301) |
| `v7` | § Watch and recover context (step 7) | Move the macOS pressure check into an engine command, if one is built. | [#1352 — Assess whether bkit needs a manage CLI command family](https://github.com/cbartens/bkit/issues/1352) |
| `v7` | § Opening round (step 10), `Forecast` | Use the historical estimator. | [#1141 — Estimate issue duration and capacity from the repo's past data](https://github.com/cbartens/bkit/issues/1141) |
| `v7` | § Reports and finish (step 3) | Drop the manual wave-end ledger and roadmap runs. | [#1190 — Feature: Workflows keep the feature roadmap current in the tracker](https://github.com/cbartens/bkit/issues/1190), [#1274 — Merge the issues audit and roadmap utility into one audit template](https://github.com/cbartens/bkit/issues/1274), [#1275 — Engine schedules feature dates and blockers on all three trackers](https://github.com/cbartens/bkit/issues/1275), [#1276 — Closing step keeps ledgers and roadmap current after every workflow](https://github.com/cbartens/bkit/issues/1276), [#1277 — Retire docs/roadmap.md, bkit roadmap and roadmapNext on upgrade](https://github.com/cbartens/bkit/issues/1277) |
| `v7` | § Watch and recover context (step 5) | Read `bkit fids` instead of `.bkit/issues.jsonl`. | [#1273 — Replace .bkit/issues.jsonl with run logs through a wider bkit fids](https://github.com/cbartens/bkit/issues/1273) |
| `v7` | § Route and start workers (step 6), § Recovery cases (`package.json`) | Read bkit settings from `.bkit/settings.json`. | [#1133 — Extract bkit package.json config into .bkit/settings.json](https://github.com/cbartens/bkit/issues/1133) |
| `v7` | § Opening round (step 5) | Drop the prose-dependency fallback. | [#946 — GitHub blockers: write native Blocked-by links, not a body block](https://github.com/cbartens/bkit/issues/946) |
| `v7.1` | § Reports and finish, § Quota | Use harvest figures (waiting time, issue-to-ship days, value per host, friction) in the wave report. | [#942 — Harvest report: show waiting time and issue-to-ship days per issue](https://github.com/cbartens/bkit/issues/942), [#1110 — Harvest report: compare subscription value per host](https://github.com/cbartens/bkit/issues/1110), [#1134 — Feature: Audit on-disk AI sessions for friction and misuse](https://github.com/cbartens/bkit/issues/1134), [#1207 — Ship the harvest as bkit harvest stats and bkit harvest friction](https://github.com/cbartens/bkit/issues/1207) |
| Future | Antigravity prompt, § Watch and recover context (step 1) | Drop the watchdog reminder once the host re-reads the rules by itself. | [#1305 — Re-read the rules after compaction on Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1305) |
| Future | § Route and start workers, § Host tools | Add cloud workers and workers on other hosts. | [#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293), [#1294 — Feature: Let a manager run workers on other hosts by a configured order](https://github.com/cbartens/bkit/issues/1294) |
| Host results | § Host tools | Remove each `(probe)` a real run settles, and revisit Agent Teams after the next Claude CLI run. | [#1348 — Compare native agent teams with separate worker chats](https://github.com/cbartens/bkit/issues/1348) |

