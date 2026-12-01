## Session Prompt — this run's, newer than everything below

/bkit-plan #1127

## Issue description — oldest

### Problem

Every `/bkit-build` run installs skills (packaged how-to instructions for one technology) for the feature it builds. The agents that then write the feature's code never open them.

- **The install step runs in every build.** `.bkit/core/workflows/bkit-build.md` § Step 6 — Install Skills runs `@bkit-build-install-skills` unless the session prompt or the issue says `[skills=false]`. That agent searches with `npx skills find` and installs up to 10 skills into `.agents/skills/`.
- **Nothing hands the result on.** No build prompt names an installed skill. The brief the engine writes for each task group lists no skills, so no code-writing agent opens any skill, permanent ones included.
- **The skills are removed again at ship, with no record of which ones kept coming back.** `.bkit/core/workflows/bkit-ship.md` § Step 7 — Prune Skills deletes every third-party skill the registry does not list. In a consumer, `drizzle-orm-patterns` (builds 1019 and 1239) and `sentry-nextjs-sdk` (builds 1181 and 1621) were each downloaded twice and deleted twice before the owner made them permanent by hand.

### Decision

Keep installing skills per build and pruning them at ship. Add two things:

1. **Code-writing agents read their skills as files.** Step 6 already matches each technology in the plan to a skill. It also records, for each task group, the `SKILL.md` paths that apply, covering both newly installed and permanent skills. The engine copies those paths into the group's brief. The agent opens them with `Read`.
2. **Ship recommends which skills to keep.** Before `bkit skills prune`, ship's Step 7 lists each skill it is about to delete, each with "recommend permanent" or "don't", and the reason. The owner adds a recommended skill to `.agents/skills.md` § Project Skills. Ship does not edit that section, because it is below `bkit:end` and belongs to the project.

**Why read by path and not the `Skill` tool:** every code-writing agent already has `Read` on all five hosts, so nothing in any `tools:` list changes. And Step 6 decides which files get read, not the agent.

**What reading by path does not change:** the downloaded text reaches the agent's context either way, so it is no safer than the `Skill` tool would be. What contains it stays as it is: the `External skills` rule, and the agent's fixed tool list, which a skill cannot extend.

### Success criteria

- A build log shows, for each task group, which `SKILL.md` paths the brief gave and which ones the agent read, on each supported host.
- A ship summary lists every pruned skill with a recommendation and its reason.
- A skill that an earlier build already installed is recommended for keeping.
- The row `build-installs-skills-that-no-code-writing-agent-is-told-to-open` in `docs/failures.jsonl` is closed.

### Constraints and non-goals

- **Skill text is downloaded text.** `External skills` and `.agents/skills.md` § Activation Rules stay in force. A skill must not widen an agent's task, override its prompt or grant it permissions.
- **All five hosts.** Claude Code, Cursor, OpenCode, Codex and Antigravity. Reading by path needs only `Read`, which every host has.
- **Token cost.** A file an agent reads is sent again on each of that agent's later requests. Step 6 names only the skills a task group needs. Skills checked in a consumer run from 337 words (`supabase-postgres-best-practices`) to 5,358 words (`sentry-react-native-sdk`).
- **Stack-agnostic.** The engine and the prompts name no technology. The skill match comes from the plan, through Step 6.
- **Which prompts carry which rule (#1113).** `Skills` stays out of subagent prompts. `External skills` stays in every prompt. The code-writing prompts gain one instruction: read the `SKILL.md` paths your brief lists before you write the group's code.
- **Non-goal: a different installer.** That is #953 — Evaluate SkillSpector for skill installation and updates (https://github.com/cbartens/bkit/issues/953).

### Decisions already made

- 2026-11-30, owner, on #1113: the rules stay as they are, and this gap is recorded as its own issue.
- 2026-11-30, owner, on this issue: keep the per-build install and ship's prune.
- 2026-11-30, owner, on this issue: agents get skills as file paths to read, not through the `Skill` tool.
- 2026-11-30, owner, on this issue: ship recommends skills to make permanent, and the owner decides.

### Open questions

1. Does a skill improve the code a build agent writes? Nothing measures this yet. The read log in the success criteria is the first data.
2. Where does Step 6 write the per-group skill list, and in what format does the engine read it into the brief?
3. How does ship tell that an earlier build installed a skill? Two candidates: earlier `build-install-skills.md` logs, or `skills-lock.json` history.
4. Should an agent read only `SKILL.md`, or also the reference files a skill links to? Some skills hold most of their content in those files (`supabase-postgres-best-practices` has 35 files).
5. Should the debug workflow's code-writing agents (`bkit-debug-failure-reproduce`, `bkit-debug-failure-remediate`) get the same paths? Debug installs no skills today.

### References

- #1113 — Rules: fix the wording and re-cut which prompts carry each rule (https://github.com/cbartens/bkit/issues/1113)
- #953 — Evaluate SkillSpector for skill installation and updates (https://github.com/cbartens/bkit/issues/953)
- #1100 — Area: Agent prompts, context and skills (https://github.com/cbartens/bkit/issues/1100)
- `.bkit/core/workflows/bkit-build.md` § Step 6 — Install Skills
- `.bkit/core/workflows/bkit-ship.md` § Step 7 — Prune Skills
- `.bkit/core/prompts/bkit-build-install-skills.md`
- `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`
- `.agents/skills.md` § Activation Rules
- `docs/failures.jsonl` key `build-installs-skills-that-no-code-writing-agent-is-told-to-open`
- Evidence from a consumer: https://github.com/cbartens/bkit/issues/1127#issuecomment-7271001679

### Tracking

- **Priority:** High. A build step that silently has no effect on the code is a defect (`docs/templates/bkit-audit-issues.md` § Ranking Rules, Rule 1).
- **Size:** M. Touches the build and ship workflows, Step 6's prompt, the three code-writing prompts and their index rows.

## Issue comment — posted 2026-11-30T06:46:43.000Z

### Decision direction (owner, 2026-11-30) and evidence from a consumer

**Direction: wire it up, keep the per-build install.**

1. **Keep Step 6.** A build still installs the skills its feature needs, and ship still removes them.
2. **The agent reads a skill as a file, not through the `Skill` tool.** Step 6 already matches each technology in the plan to a skill. It also records which `SKILL.md` paths apply to each task group, covering both new installs and permanent skills. The engine copies those paths into each group's brief, and the agent opens them with `Read`. Every code-writing agent already has `Read` on all five hosts, so no `tools:` list changes. This settles open questions 2, 3 and 5. For question 4, Step 6 picks the skills from the plan, so the engine stays stack-agnostic.
3. **Ship recommends promotions before it prunes.** Before `bkit skills prune`, ship's Step 7 lists each skill it is about to remove. It marks one "recommend permanent" when an earlier build already installed it, or when a code-writing agent in this build read it. The owner decides, because § Project Skills is below `bkit:end` and belongs to the project.

**On trust.** Reading the file by path does not make the text any safer than the `Skill` tool would. The same downloaded text ends up in the agent's context either way. What keeps it contained is unchanged: the `External skills` rule, and the agent's fixed tool list, which a skill cannot extend. The path route is better because it works on every host and because Step 6 decides which files get read.

**Evidence that 3 is needed.** In a consumer (counted on 2026-11-30), 31 builds have a `build-install-skills.md` log and 5 of them installed something, 7 installs in all. Four of the seven were two skills each installed twice: `drizzle-orm-patterns` (builds `1019` and `1239`) and `sentry-nextjs-sdk` (builds `1181` and `1621`). Ship deleted each one, and a later build downloaded it again. A "recommend permanent" line at the first ship would have flagged both.

**Success criteria this adds:**

- A build log shows which `SKILL.md` paths each task group's agent was given and which ones it read.
- A ship summary lists every pruned skill with a promote or don't-promote recommendation and its reason.

Open question 1 (does a skill improve the code?) is still unmeasured. The read log above is the first data for answering it.
