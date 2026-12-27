# Manager prompt revision for #260 (final text prepared, waiting for the manager's go, not published)

Base: the five host prompts of 24 December 2026 (Claude 8025518744, Codex 8025518251, Antigravity 8025518927, OpenCode 8025519608, Cursor 8025520503), listed by index comment 8025545253. They replace the full prompt 7929068859, so the revision is made against them. Replacements 4 to 7 fold in the four later "for the next prompt version" comments: 8025545253 (the index, one paste per host), 8033043630 (phone access), 8048771627 (re-read after compaction) and 8050015882 (the CLI manager reads its own usage).

Replacements 1 to 3 and 5 to 6 are identical in all five host prompts; replacements 4 and 7 name the host they apply to. Apply each in every host prompt it names, then post the five revised prompts and a revised index as new comments. Never edit the old ones.

## Replacement 1 — plan review follows the saved `ask`

Old (step 4, first match):

> - **If** the point is `build.plan` (plan review) **and** `ask: false` → have the worker record `Accept (assumed)` and carry on.

New (two lines, same position):

> - **If** the point is `build.plan` (plan review) **and** the run's saved `ask` is true (`bkit counters max --point=build.plan` prints `ask: true`; headless runs always print false) → hold the build and ask the owner. Only the owner answers it; never answer it as the manager.
> - **If** the point is `build.plan` **and** the saved `ask` is false or the run is headless → the worker records `Accept (assumed)` and carries on. Report the plan as unreviewed.

## Replacement 2 — ship reports and defers, never asks

Old (step 4, second match):

> - **If** a `/bkit-ship` worker asks to confirm assumed items (`reason=assumed`) → do not ask the owner. Have the worker confirm none, write their deferrals (`bkit-ship.md` § Confirm Assumed Items, step 4) and merge. Report the items.

New:

> - **If** a `/bkit-ship` worker lists assumed items → nothing to answer. `/bkit-ship` § List and Defer Assumed Items reports every open item and writes one `needs-decision` deferral for each without asking. Report the items.

## Replacement 3 — landing reports and lands

Old (§ Review and land step 1, last bullet):

> - Report every open assumed acceptance, unreviewed plans included. Never ask the owner to confirm one or hold the landing for one.

New:

> - Land each build through `/bkit-ship`, whose list-and-defer route reports every open assumed acceptance, unreviewed plans included. Never ask the owner to confirm one or hold the landing for one.

## Replacement 4 — the index (comment 8025545253)

Post a new index comment that links the five new prompt comments in place of the five old ones, with each host's State column unchanged until a run proves otherwise. Keep the "What changed" list and add these bullets:

> - **Plan review:** The build holds for the owner only when the run's saved plan `ask` is true; otherwise the plan is recorded as unreviewed and the build continues. Landing goes through `/bkit-ship`, which reports every open assumed acceptance and never asks ([#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335)).
> - **Phone access:** Claude and Antigravity start with `--remote-control`; Cursor and OpenCode have a new start step.
> - **After compaction:** The manager re-reads this prompt from `{RUN_DIR}/prompt.md`.
> - **Claude CLI quota:** The manager reads its own usage.

In the "What to change as releases ship" table, delete the row "`v6.4` | § Decisions and worker pauses (step 4) | Remove the `build.plan` and ship assumed-items lines | #1335", because the lines now follow the saved setting and no longer need removing.

## Replacement 5 — phone access from the first turn (comment 8033043630)

Start steps per host:

<!-- prettier-ignore -->
| Host | Edit |
| --- | --- |
| Claude | In the start command add `--remote-control "Manage {N}"` (`{N}` is the parent issue number), giving `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1 claude --remote-control "Manage {N}" --permission-mode bypassPermissions --model claude-opus-5-5 --effort high --agents '{...}'`, with `--agents` unchanged. |
| Antigravity | Start command: `agy --remote-control --model gemini-4-neon-high --mode auto`. |
| Cursor (Grok Build) | New start step before pasting the prompt: type `/remote`, press Enter on **Remote Control** until it reads `Connected`, and approve the phone once. |
| OpenCode | New start step: run `opencode pair` in a second terminal and open its one-time link. By default the server listens only on this Mac. A phone on the local network needs `opencode service set hostname 0.0.0.0` then `opencode service start`; `opencode pair --remote` exposes the server to the internet behind its password, so leave that to the owner and never make it the default. |
| Codex | Note in the start steps: phone access cannot be set up from the CLI; for it, run the manager in the desktop app. |

Also in § Host tools:

- Claude, `Alerts` row, CLI cell. Old: "The same (`/remote-control`)." New: "The same. The start command already turns Remote Control on; use `/remote-control` only for a chat started without the flag."
- Antigravity, `Alerts` row. Replace the mention of `agy remote-control start` (an always-on background service for the whole machine) with the `--remote-control` start flag, which covers only this chat and ends with it.

The comment says no host has run these changes from a phone yet, so the posted text must keep that as a note in the index State column: "Phone access flag not yet run from a phone".

## Replacement 6 — re-read the prompt after compaction (comment 8048771627)

- § Set up the run, add as new step 13 (so existing step numbers stay): "13. Save this prompt, word for word, as `{RUN_DIR}/prompt.md`."
- § Watch and recover context, step 5. Old: "re-read `.agents/rules.md` first, then the journal tail, tracker, live workers, ..." New: "re-read `.agents/rules.md` first, then `{RUN_DIR}/prompt.md`, then the journal tail, tracker, live workers, ..." (rest of the list unchanged).
- § Route and start workers, step 10 (the brief), add: "Copy the worker lines in § Workarounds into each brief from `{RUN_DIR}/prompt.md`, not from memory."

## Replacement 7 — the Claude CLI manager reads its own usage (comment 8050015882, Claude prompt only)

§ Host tools, `Read quota` row, CLI cell. Old: "No tool: the owner runs `/usage`." New: "Run `claude -p \"/usage\" --no-session-persistence </dev/null` and read the `Current week` lines. **If** it fails → ask the owner to run `/usage`." The desktop cell stays. A missing 5-hour figure is unknown, as § Quota step 1 says. The other four host prompts are untouched by this replacement.

## Checks after publication

- Each posted prompt contains the sentences "the run's saved `ask` is true" and "hold the build and ask the owner" (conditional build hold).
- Each posted prompt contains "Never ask the owner to confirm one or hold the landing for one" next to `/bkit-ship` (report-only landing).
- No posted prompt contains `Confirm Assumed Items` or `reason=assumed`.
- The Claude prompt contains `claude -p "/usage" --no-session-persistence </dev/null`; each prompt contains `{RUN_DIR}/prompt.md` in set-up step 13 and recovery step 5.
- The Claude and Antigravity start commands contain `--remote-control`.
