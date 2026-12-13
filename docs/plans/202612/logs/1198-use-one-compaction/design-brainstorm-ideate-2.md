# Design Brainstorm & Ideas

Lens: Optimal trade-off — best long-term shape, legacy constraints set aside.

Facts this brainstorm rests on (all read in this run):
- The literal `300000` lives in `.claude/settings.json`, in the frontmatter of about 40 `.bkit/core/prompts/*.md` files (rendered into every `bkit-*` Claude agent), in the `compaction-window` tip (`.bkit/core/engine/checks/tips/catalogue.ts:460-477`), and in `.bkit/core/.bkit/providers.md` § Context compaction and `prompts.md` lines 33 and 95. The Codex, Antigravity, Cursor and OpenCode renderers in `.bkit/core/engine/render/hosts.ts` already drop the key (lines 217, 313, 537, 690).
- Decision `549-compaction-threshold-is-a-tip-not-shipped` says bkit writes no threshold into consumer settings files (`.claude/settings.json`, `.codex/config.toml`); it only offers a tip. Decision `668-subagent-autocompact-window-300k` does ship it in subagent frontmatter. Both stay valid. The design must not turn the tips into written settings.
- `.bkit/core/engine/ledgers/telemetry.ts:636` already reads `input_tokens + cache_read_tokens` from Antigravity transcripts, so a context-size reader for Antigravity has a precedent in the repo.
- Owner's newest answers (Grill Q1-Q8) win: no handover or fresh-worker bridge, one recommendation at the window where bkit can read the size, nothing where it cannot, unattended runs write the recommendation to the issue progress comment and status log, recheck tracked in #690.

## Approach A — One window value, one host capability table, one shared "check once" command ⭐ Recommended

Decision order: step 2 (decisions 549 and 668 stand; the new setting only supplies the number) and step 6 (the owner's Q5 rule: recommend once where size is readable, otherwise document). The shape: `bkit.autoCompactWindow` is read once in `.bkit/core/engine/shared/settings.ts` (integer, default `300000`, bad value falls back to the default like the other keys). A small table in code lists each host with one of three states: `native` (Claude, Codex, Antigravity CLI), `recommend-once` (any host where a size reader exists), or `none-documented`. Everything else derives from that table and the one number: the `compaction-window` tip text, the Claude subagent frontmatter (the renderer injects the value, so the literal comes out of the ~40 prompt sources), and the § Context compaction table in `providers.md`, which gets a test that fails when the table and the code disagree. One shared command (working name `bkit compaction check`) takes the host and the chat id, asks that host's size reader for the current size, and does nothing unless the size is at or above the window and no marker for that chat exists. When it fires it writes the marker first (so a crash cannot repeat it), prints the one-line "run `/compact`" recommendation (`/summarize` for Cursor), and in an unattended run also appends to the issue progress comment and the status log. Any read failure (missing log, new format) exits quietly with no output and exit code 0. Host hooks call the command where the host has a hook that sees each turn; the Cursor branch is decided by the spike (automatic `/summarize`, advise-only, or nothing).
- Complexity: MEDIUM. One new command, one new reader per host that has a readable size, one marker store, one table.
- Extensibility: a new host or a host that gains a native setting is a one-row table change plus a reader. A host that later exposes a way to run compaction (Cursor's SDK `summarize()`, if the spike proves it reaches the live chat) swaps the output step only.
- Risk: the size readers lean on undocumented host files (the Antigravity transcript path and fields). A format change makes the reader silent, so a run goes back to climbing toward 512k with no warning. Mitigation: the reader is covered by a fixture test, and the quiet-failure case is a documented state, not an error.
- Maintenance: LOW after build. The table and test keep `providers.md` honest; the single command is the only runtime piece to keep alive. Reader upkeep follows host releases (tracked by the #690 recheck list).
- Friction vs ideal: touches `settings.ts`, `hosts.ts` (inject value), the ~40 prompt sources (remove the literal, which regenerates the host mirrors), `catalogue.ts`, `providers.md`, `prompts.md` lines 33 and 95 and their `hosts.test.ts` assertion, plus new hook wiring per host. It breaks the current "every `bkit-*` agent carries the literal" test, which must change to "carries the configured value". It also needs a new `status.jsonl` row type; name it by the #1193 convention, do not invent one.

## Approach B — One number plus tips and docs only (no runtime recommendation)

Make `bkit.autoCompactWindow` the single source for every place bkit states the window (tip, subagent frontmatter, providers.md). Add no hook and no command. Hosts without a native setting get a documented limitation and the manual `/compact` / `/summarize` advice in `providers.md`.
- Complexity: LOW.
- Extensibility: easy to extend the number to new hosts, but any later runtime nudge is a fresh design.
- Risk: it does not meet the owner's Q5 rule, so it fails Success Criteria 2 and 3. Antigravity chats keep reaching ~512k, and 57.7% of Gemini spend in the #1108 data sits in those long turns.
- Maintenance: lowest of the three.
- Friction vs ideal: same literal-removal edits as A (settings.ts, hosts.ts, prompt sources, tip, docs), nothing else. This is the right first slice if the readers cannot be built, but it is not the end state the owner asked for.

## Approach C — Same single number, but the check runs at workflow step boundaries instead of host hooks

Same setting, table and shared command as A. The difference is when the command runs: bkit's own workflow prompts call it at phase boundaries (start of each step, each subagent hand-off) rather than through per-host hooks. Hosts with no hook support (Antigravity App / IDE has none confirmed) still get the check, because the agent runs a command it was told to run.
- Complexity: MEDIUM. Fewer host-specific files than A, but every workflow prompt carries the extra step, and `.bkit/instructions.md` shared wording has to be extended without shrinking existing clauses.
- Extensibility: uniform across hosts for free; but a chat that grows inside one long step is not checked until that step ends.
- Risk: it depends on the model following a prompt line, so the check silently skips when an agent forgets or when work is outside a bkit workflow. A single huge step can still blow past the window by a lot.
- Maintenance: MEDIUM. Every workflow edit has to keep the check line intact, and it adds a small token cost per step.
- Friction vs ideal: touches the same engine files as A, plus many workflow and prompt files, and the `bkit-debug` and `bkit-ship` workflows must be named in the change (per the build-changes memory). A fits the Q5 wording better (recommend when the size crosses the window), so C is the fallback for a host where hooks turn out not to exist.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| The new setting only supplies the number. Tips stay tips and `.claude/settings.json` / `.codex/config.toml` stay consumer-owned; only subagent frontmatter is written, as today. | Have install write the value into `.claude/settings.json` and `.codex/config.toml`. | Decision `549-compaction-threshold-is-a-tip-not-shipped` stands (Decision order step 2). Issue text saying the setting "drives native settings" is read as "drives the tips and frontmatter". If the owner wants written settings, that overturns 549 and goes to the human. |
| Take the literal `300000` out of the ~40 prompt sources and inject the configured value in the renderer. | Keep literals in sources and rewrite them with a find-and-replace on upgrade. | One source of truth (Success Criterion 1); a replace-on-upgrade step is another moving part that can drift. |
| A per-host three-state table in code (`native`, `recommend-once`, `none-documented`) drives the tip, the renderers and the `providers.md` table, with a test that compares them. | Hand-maintained prose in `providers.md` only. | Criterion 5 asks for a stated case per host; a test is what keeps it true. |
| Recommend-once is one shared command with a per-chat marker written before the output and silent failure on any read error. | Per-host scripts with their own logic. | Matches the edge cases: one recommendation per chat, never fails a run, parallel workers each measure only their own chat. |
| Recommended: A, with C as the fallback for a host that has no per-turn hook, and B as the first slice if no size reader can be built. | B only; C only. | A meets Q5 and fires mid-step. B does not meet Q5. C can miss a long single step. |
| No handover or fresh-worker bridge for unattended workers; the recommendation goes to the issue progress comment and status log. | The issue's original handover bridge. | Owner answers Q1, Q3 and Q7 settle it; not reopened here. |
| Cursor and per-host readable-size questions stay spike work for the design stage, with the result recorded in `providers.md` and #690. | Decide now from docs. | The 9 Dec check read docs but never touched a live chat (Grill, Open). I did not run a spike, so no live claim is made here. |
