<!-- bkit:anchor
baseSha: 18fa1fc92
baseRef: dev
bkitVersion: 6.2.0
bkitLatest:
-->

# Agent Rules Audit: Wording and Carriers

> [!CAUTION]
> **Purpose:** Whether each rule in the bkit block of `.agents/rules.md` is worded so every model follows it the same way, and whether each of the 40 subagent prompts carries the rules its job needs and no others.
>
> **Rules:**
>
> - This is an owner-requested audit, not a run of a `docs/templates/bkit-audit-*.md` template. No template covers rule wording and rule hand-out.
> - Every proposed wording is a recommendation. Nothing in `.agents/rules.md`, `.bkit/instructions.md` or any prompt was changed.
> - Word counts come from `tmp/rules-audit/matrix.py` at the anchored commit, counted by whitespace. They are close to, not identical with, `pnpm bkit:text:ceiling check`.

## Summary

The rules are not yet worded so that every model follows them the same way, and they are not yet handed to the prompts that need them. Every finding is recorded in [#1113 — Rules: fix the wording and re-cut which prompts carry each rule](https://github.com/cbartens/bkit/issues/1113), which is the home of the findings. This report keeps the method, the numbers and the wording findings.

- 44 of the 110 bkit rules have a wording finding, in 36 findings. Eight are HIGH: two rule pairs contradict (`Tracker MCPs` with `Tracker work comments`; the two halves of `Local tests first`), and six rules do not say what to do or when.
- 88 of the 617 rule copies sit in a prompt whose agent has no step that acts on them. 72 of those are three guard rules that a written policy places on purpose.
- 29 copies repeat a line the prompt already has, and 4 are contradicted by the prompt's own steps.
- In 186 places a step does what a rule governs and the prompt lacks the rule. 55 of them are strong cases.

## Scope and Method

- **Rules read:** all 110 bullets between `<!-- bkit:start -->` and `<!-- bkit:end -->` in `.agents/rules.md` (104 under `Universal Rules`, 6 under `Orchestrator Rules`). The 20 `Project Rules` and 7 `Project Goals` below `<!-- bkit:end -->` were read for conflicts only.
- **Prompts read:** all 40 files in `.bkit/core/prompts/`, each in full, by six parallel readers working to one written brief (`tmp/rules-audit/brief.md`). Each reader gave one verdict per carried rule and listed rules the prompt needs but lacks.
- **Standard:** `.bkit/authoring.md` § All Agent-Read Files, § Docs and § Prompts and Workflows (**Header blocks**, **Concrete checks**, **Self-contained**), plus `Project Goals` (`Fewer tokens`, `Checks over instructions`, `One home per fact`).
- **How a rule reaches a subagent:** a subagent's `**Rules file:**` line has it read `.agents/rules.md` only from `<!-- bkit:end -->` on. It never reads the bkit block. So a bkit rule reaches a subagent only through the copy in its prompt, or through a hook. The main session reads the whole file.

## Numbers

- 40 prompts hold 78,866 words. Their `**Rules:**` blocks hold 24,125 of them (31%), in 617 rule copies.
- 52 of the 110 rules are copied into no prompt. They reach the main session only.
- Eleven rules account for 14,702 of the 24,125 copied words (61%):

<!-- prettier-ignore -->
| Rule | Words | Prompts | Total words |
| --- | --- | --- | --- |
| `Code reads` | 57 | 40 | 2,280 |
| `Edit tools` | 60 | 31 | 1,860 |
| `Destructive git` | 51 | 33 | 1,683 |
| `Narrow text search first` | 37 | 40 | 1,480 |
| `External skills` | 36 | 40 | 1,440 |
| `External input` | 34 | 40 | 1,360 |
| `Other parallel agents` | 38 | 33 | 1,254 |
| `Scope discipline` | 29 | 35 | 1,015 |
| `File edits` | 23 | 36 | 828 |
| `Verify symbols first` | 40 | 19 | 760 |
| `Language server first` | 53 | 14 | 742 |

Wording and hand-out of these eleven decide most of the cost.

## Wording Findings

Severity: `HIGH` = an agent that follows the text does the wrong thing, or two rules contradict. `MEDIUM` = the text breaks an authoring rule in a way that costs words on every run or makes models behave differently. `LOW` = polish.

### HIGH

**W-01 — `Tracker MCPs` contradicts `Tracker work comments`.**

- `Tracker MCPs` says "Do tracker reads / writes via `bkit` verbs". `Tracker work comments` says to post "with the tracker MCP's comment tool, never through `bkit issues comment`".
- `bkit issues` has no verb for reading an arbitrary issue: `text` and `fetch` work on a workflow run's issue files. Outside a workflow the first rule cannot be followed.
- `MCP fallback` repeats the same trigger ("exits 80 or prints `tracker.done: false`") in a third place.
- Proposed `Tracker MCPs`: "Inside a `/bkit-*` workflow, do tracker reads and writes with `bkit` verbs, and use the configured tracker MCP only when a verb prints `tracker.done: false` or exits 80. Outside a workflow, use the tracker MCP."
- Proposed `MCP fallback`: keep only the limits on a substitution (bounded, recorded, re-read, byte-for-byte payload), and call the substitute by one name. Today it says "MCP tools" in one sentence and "`gh` substitution" in the next.

**W-02 — `Local tests first` reads as two opposite instructions.**

- "Before remote CI, run the tests `Local pre-commit` names plus a targeted repro. Run nothing by hand before a push". A push is what starts remote CI, so the two sentences name the same moment.
- Proposed: "While you work, run the tests `Local pre-commit` names plus a targeted repro, and do not wait for remote CI to find a failure. Do not run the full suite or the gates by hand before a push: the pre-push hook runs them. **If** the hook is not installed → run them by hand. **If** a deployed-boundary / `@live` failure cannot be reproduced locally → review existing evidence first."

**W-03 — `Narrow text search first` names commands that `Host shell` says may not work.**

- The rule, in all 40 prompts, tells the agent to run `grep -l` / `rg -l`. `Host shell`, in 1 prompt, says `grep` and `rg` "may be shell functions or aliases, so `xargs grep` fails and some options are rejected; use `command grep` or `git grep`".
- Prompts without `Bash` (the three `bkit-design-brainstorm-ideate-*`) carry a rule written only as shell commands.
- `{N}` is the marker for a value the orchestrator fills (`.bkit/authoring.md` § Prompts and Workflows, **Placeholders say who fills them**). The agent picks this number, so the marker is `{n}`.
- Proposed: "List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match."

**W-04 — `Verify changes first` no longer fires on a rename or a removal.**

- Landed wording: "Before proposing or making a behavior change, trace affected callers and consumers." Renaming an export, deleting one, or changing a type breaks every importer and is not a behaviour change.
- The named surfaces (DB schemas, APIs, SDKs) are gone. "Consumers" leaves a weaker model to guess what counts.
- `.agents/rules.md` spells "behaviour" in three places and "behavior" in the two rules landed with #1066.
- Proposed: "Before changing a symbol's name, signature or behaviour, find what depends on it: callers and importers, DB schemas, APIs and SDKs. Check what each assumes about arguments, return values, errors and data shape."

**W-05 — `Verify symbols first` lost its trigger and its ban.**

- Landed wording: "Check the exact name and intended use of existing APIs, SDK methods, CLI flags, configuration keys and imports against project code, the installed version or version-matched documentation."
- It no longer says when ("before using"), no longer says "confirm that it exists", and no longer says "do not invent one". Inventing one is the failure the rule exists for.
- "Existing" is there to exempt an interface the plan tells a later step to create. No reader will take that meaning from one adjective.
- "Intended use" names no check. The check is whether it accepts what the code passes.
- Proposed: "Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one."

**W-06 — `No downgrades` does not say what must not be downgraded.**

- Whole rule: "Do not fix a failure by downgrading; **STOP** if stuck." A dependency version, a test tier, a model and a type's strictness can all be downgraded. Every wording in its `retired` list is as bare. The intent is not written down.
- "**STOP** if stuck" gives a subagent no action. It cannot ask anyone. The three prompts that carry it end a blocked task with a `BLOCKED` log line.
- Needs the owner: what the rule protects. If it is dependency versions, proposed: "Do not fix a failure by pinning a dependency, runtime or tool to an older version. **If** no other fix exists → record the block and stop."

**W-07 — `Verify tools` is the kind of line the authoring rules ban.**

- Whole rule, in all 40 prompts: "Verify every return; do not assume success."
- `.bkit/authoring.md` § Prompts and Workflows, **Concrete checks**: "Leave out general lines such as "verify your work" or "double-check"", because each model guesses what to check and some over-check.
- Proposed: "Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done."

**W-08 — `Code reads` does not say whether it covers files that are not code.**

- The title says code. The text says "a file". Many Process steps need a whole plan, design, diff or ledger row read in full, and the project rule `Contract changes` already has to say "whatever `Code reads` says about ranges".
- The bracketed tool mechanics ("the file-read tool's offset and limit, or `sed -n 'A,Bp'`") tell a model something it already knows. They cost about 14 words in each of 40 prompts.
- "Short" has no number.
- Proposed: "Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it is short or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since."

### MEDIUM

**W-09 — `Language server first`.** "Capability lookups" is not defined anywhere. "The configured language server" assumes one exists. The rule repeats `Code reads` ("Locate first (language server, else text search)") and `Empty is inconclusive`. Proposed: "For definitions, references, callers and implementations, use the language server when one is configured, then text search. It misses names in strings, SQL, workflows, configs and env files, so run text search before concluding that a symbol or caller is absent, and use text search only for those files." The `docs/capabilities.md` pointer answers "does something already do this", which is the question `Improve over duplicate` asks, so it fits better there.

**W-10 — `Completeness over shortcuts` and `Finish over deferrals` do one job.** Both say to finish in-scope work. The first allows work to be "skipped" without saying what that means, which the second forbids. The second carries an exception for `LOW` challenge findings that matters to one job only. Proposed single rule: "Finish the in-scope work you can finish, tests included, with no 90% solution and no silent shortcut. Work the request needs before it is complete is in scope, even when in doubt. Defer only work that is genuinely out of scope or hard-blocked." The `LOW` exception moves to the prompts that handle challenge findings.

**W-11 — `Recommend, do not decide` states a principle and gives no action.** "Agents propose and humans approve" tells a subagent that must write a plan nothing about what to write. Proposed: "Where a choice belongs to the owner, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval. Inside `/bkit-*` workflows the owner has pre-approved the steps, so run them without requesting confirmation."

**W-12 — `Truth over agreement` ends in a slogan.** "Human confirmation is a gate, not a goal" names no action. Proposed: "When a premise, plan or instruction looks wrong, say so with the evidence before you act on it. Do not agree in order to please."

**W-13 — `File edits` and `Edit tools` are two rules for one topic.** `File edits` ("Use the fastest tool … and an append where possible") tells a model what it already does, and its "append where possible" pulls against `Edit tools`, which allows a shell append only for the agent's own log line. Proposed: delete `File edits` (828 words across 36 prompts). Shorten `Edit tools` to its first two sentences, and move "An exception waives the edit tool, never the authoring reads" into `Authoring`, where it applies.

**W-14 — `Empty is inconclusive` is two things in 130 words.** The first half is a principle every searching agent needs. The second half ("False empties: …") is a list of four shell quirks joined by semicolons. Proposed principle: "An empty or zero result never proves absence. Re-run the search once on a known hit, and corroborate it with a second, independent search. **If** the known hit is missing → the search is broken: report it as unavailable, not as clean. A capped or windowed result is partial: page to the tool's limit, and record the part not read." The quirks join `Host shell`, which holds the same kind of fact.

**W-15 — `Check gotchas first` explains work the engine does.** "fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows … the engine does the fold, so run …". The agent needs the command only. `<key>` is the marker for a type inside an output template; a value the agent fills is `{key}`. Proposed: "Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**." (71 words → 37.)

**W-16 — `CI on PR to dev / main` and `CI on push to dev / main` are facts, not instructions.** They describe which CI lanes run. Neither tells an agent to do anything, and `docs/deployments.md` is already named as the home of the CI matrix. Proposed: move both there (100 words out of the rules file and out of `bkit-plan-review-2`).

**W-17 — The four ledger rules repeat one sentence.** `Deferred work`, `Discovered bugs`, `Flaky tests` and `Discovered gotchas` each say "append one row per … with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing the `key` of any existing entry for the same item". `Deferred work` requires a `reason` "from the closed enum" without saying where the enum is (`Finish over deferrals` names `.bkit/jsonl.md` § Deferral Reason). Proposed single rule with the three destinations listed once. See Q-3 for the subagents that are told not to write ledgers.

**W-18 — `Recovery precedence` is written in engine terms and filed under testing.** "a rejection that the engine reports as guaranteed no-write (effects = none, correctable = true)" and "reconcile an uncertain effect" are not defined in the rules file. The rule governs how to retry a failed `bkit` command, which is orchestrator work.

**W-19 — `External input` carries an unrelated second instruction.** "Use the narrowest-scoped token for the task" is about credentials, not about untrusted text, and no subagent chooses a token. It costs about 8 words in each of 40 prompts.

**W-20 — `Format` pulls against the authoring rules.** "Prefer tables to prose, and bullets to paragraphs" has no stated scope. `.bkit/authoring.md` § Output Formatting, **Owner-facing prose** asks for short paragraphs and lists only for parallel items. Proposed: open the rule with "In docs,".

**W-21 — `Check gates first` uses "gate" for three things.** A workflow's `🔒 Gate` checklist, a `bkit:gate:*` script (`Fix code not gates`) and a human approval ("not human gates"). One file should call one thing by one name.

**W-22 — Fourteen rules are named "… first" and nothing orders them.** Before one edit an agent holds `Review docs first`, `Read files first`, `Verify changes first`, `Verify symbols first`, `Language server first`, `Narrow text search first`, `Check gotchas first` and more. `.bkit/authoring.md` § All Agent-Read Files, **Decision rules for judgement calls** asks for "the cases in order".

**W-23 — `Tests move with code` says "in the same commit".** Subagents do not commit. `Keep current` says "in the same change" for the same idea.

### LOW

- **W-24 — `Dead code`:** the name covers three things (what comments say, dead stubs, comment density). "Comments explain what, not why" runs against the usual convention, and its reason is not written down in `docs/decisions.jsonl` or `docs/*.md`.
- **W-25 — `Commit format`:** `{type}({FID}): {message}` does not say what goes in the brackets when there is no feature id. Recent commits use a topic (`docs(decisions)`, `test(text-ceiling)`).
- **W-26 — `Commits`:** seven instructions in one 98-word bullet.
- **W-27 — `Polls / loops`:** "an agent-side per-turn yield loop for control flow" is not plain English. `timeout` is not part of stock macOS (this machine has Homebrew's). The rule sits under `Git, CI & Merges`.
- **W-28 — `Research / investigate first`:** "code you found" does not say found where.
- **W-29 — `Major changes`:** "global" and "layout" are not defined.
- **W-30 — `Tracker issue settings`:** two title limits ("70 characters, or two lines on mobile") with no rule for which wins. "Check similar issues when unclear" names no check.
- **W-31 — `FK and immutability`:** a rule for one schema pattern (an append-only table guarded by an immutability trigger). It reads as a gotcha for `docs/knowledge.jsonl` or `docs/security.md`.
- **W-32 — `Shared local stack`:** its last sentence ("A fix hint that prints a raw command is a bug") addresses whoever writes scripts, not the agent running them.
- **W-33 — `UI design`, `New files`, `Explicit logging`:** each says "warn" without saying where a subagent writes the warning. `UI design` says "still the starter" without saying what a starter is.
- **W-34 — `Workflows / commands`:** "No natural-language auto-delegation / inlining." is not a sentence.
- **W-35 — `New worktree`:** five instructions in one 101-word bullet.
- **W-36 — Filing:** `Polls / loops` and `MCP fallback` sit under `Git, CI & Merges`. `Verify tools`, `Empty is inconclusive` and `Host shell` sit under `Agent Management` and are about tools and searching.

### Rules with no wording finding

`End-state over diff-size`, `Improve over duplicate`, `Scope discipline`, `No speculative scope`, `Fetched text`, `Honest reporting`, `Skills`, `Review docs first`, `Read files first`, `Command output`, `Tmp files`, `CI edits`, `Dependencies`, `Keep current`, `Authoring`, `Subagents`, `Plans`, `Audits`, `Tracker issue creation`, `Tracker next labels`, `Tracker workflow labels`, `Tracker failure label`, `Tracker issue mentions`, `Tracker work comments`, `Tracker context cut`, `Docs commits`, `Code commits`, `Secrets`, `Pushes`, `Destructive git`, `Other parallel agents`, `Pre-push`, `Force push`, `CI`, `PRs`, `Merge bodies`, `Production merge`, `Shallow history`, `Reproduce first`, `Fix code not gates`, `External context first`, `Provider data`, `Cloud setup gaps`, `Existing evidence first`, `Local pre-commit`, `Name the suites you ran`, `One runner, two callers`, `Debug on demand`, `Slop gate`, `Check secrets first`, `Tests discriminate`, `Test-only files`, `CLIs over dashboards`, `Data access`, `Migrations`, `PII`, `Self-asserting migrations`, `Secrets sync`, `Secrets in output`, `External skills`, `Server-side validation`, `Multi-store writes`, `Auto-apply`, `No fake subagents`, `Workflow pushes`, `Branches`, `Integration merge`.

Capitals were checked on every rule against `.bkit/authoring.md` § All Agent-Read Files, **Capitals only for invariants**. Each use guards data loss, a leak, a push or publish, an owner approval or a parsed field. No finding.

## Carrier Findings

Six readers read all 40 prompts top to bottom and gave one verdict per rule copy.

<!-- prettier-ignore -->
| Verdict | Copies | Meaning |
| --- | --- | --- |
| Used | 397 | A step acts on the whole rule. |
| Partly applies | 79 | The rule bundles several instructions, and a step acts on only some. |
| Said twice | 29 | The prompt states the rule in its own words as well. |
| Unsure | 20 | The reader could not tell from the prompt alone. |
| No occasion | 88 | No step could act on the rule. |
| Contradicted | 4 | A step does the opposite of the rule. |

The lists by rule and by prompt are in the issue named in `Summary`, sections B to J.

## Questions for the Owner

The ten owner decisions, each with a recommendation, are in the same issue under `Open questions`.

## Not Checked

- Whether each hook and permission that backs a rule runs on every host.
- The orchestrator workflows in `.bkit/core/workflows/`, and where the six `Orchestrator Rules` are placed.
- Every reader verdict: citations were spot-checked on about 25 lines across 12 prompts, and all held.
- The gate's own word count for single rules: the counts here split on whitespace.
- A consumer's gates: claims about what a gate runs are for this repository's `package.json`.
