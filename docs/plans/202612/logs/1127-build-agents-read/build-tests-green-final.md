Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1127-build-agents-read-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/context.test.ts` "parses Skills by Group from build-install-skills.md into code and tests briefs and emits skills" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/context.test.ts` "drops missing files, traversal paths, non-skill paths and bkit-* skills from Skills by Group" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/context.test.ts` "writes None. under Skills to read when a group maps to None or is unmapped, and omits the section without build-install-skills.md" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/summary.test.ts` "renders build Skills section with per-group given and deduplicated read SKILL.md paths" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/skills.test.ts` "recommends permanent when an earlier feature build-install-skills.md installed the skill" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/skills.test.ts` "recommends permanent when a build-plan log in this feature read the skill and don't promote otherwise" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/skills.test.ts` "preserves existing pruned rows in ship-prune-skills.md when recommend and prune --artifact re-run on resume" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/skills.test.ts` "handles missing .agents/skills.md and failed removals across recommend and prune --artifact without editing .agents/skills.md" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/skills.test.ts` "rewrites the --artifact report with pruned and failed statuses while keeping prune JSON output unchanged" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "renders ship Pruned Skills section from ship-prune-skills.md" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:" | red | passed |
| 3 | `.bkit/core/engine/render/hosts.test.ts` "renders build skill-mapping and SKILL — read instructions across all five hosts" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/context.test.ts` "accepts mixed bare and quoted dotted group paths while rejecting traversal" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/skills.test.ts` "retains dotted skill rows from current install bullets and linked Markdown reads" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/skills.test.ts` "recommends permanent when an earlier feature build-install-skills.md installed the skill" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/skills.test.ts` "ignores linked skill reads with dot-dot segments or paths outside the skill folder" | passed-accepted | passed |
| 8 | `.bkit/core/engine/commands/workflow/skills.test.ts` "returns structured recommendations without an artifact and skips a missing registry" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/skills.test.ts` "reports both prior build identifiers from current install bullets and current log filenames on resume" | passed-accepted | passed |
| 10 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md" | taken-over | passed |
| 10 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "reports current recommendations and reasons only on successful evaluation" | red | passed |
| 11 | `.bkit/core/engine/render/hosts.test.ts` "renders column-zero skill read examples and scoped read instructions for every build writer" | red | passed |
| 11 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "checks installation and group mapping separately at Gate 6" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/skills.test.ts` "counts a pinned install bullet whose skill id contains spaces as an earlier install" | red | passed |
| 13 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build writers re-read briefed skills in each fresh invocation" | red | passed |
| 13 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/context.test.ts` "keeps skill paths from a titled group line and warns when Skills by Group has no parseable line" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/skills.test.ts` "marks a pruned skill without a recommendation row as not evaluated" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/skills.test.ts` "keeps pruned rows from a padded report on resume" | red | passed |
| 17 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build-install-skills keeps the full third-party skill quality bar" | red | passed |
| 18 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "holistic remediation reads only engine-validated skill paths" | red | passed |
| 20 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md" | red | passed |
| 19 | `.bkit/core/engine/render/hosts.test.ts` "renders column-zero skill read examples and scoped read instructions for every build writer" | taken-over | passed |
| 21 | `.bkit/core/engine/commands/workflow/context.test.ts` "warns when a group line maps entries that are not valid skill paths" | red | passed |
| 22 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "holistic remediation reads only the newest brief of each gap group" | red | passed |
| 22 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/steps.test.ts` "build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/context.test.ts` "brief lists the linked skill files each skill path allows" | red | passed |
| 24 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build writers open only the linked skill files their brief lists" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/context.test.ts` "drops planning and orchestration skills from Skills by Group" | red | passed |

## Gaps

None.

## Already landed

- Task 7 `.bkit/core/engine/commands/workflow/skills.test.ts` "ignores linked skill reads with dot-dot segments or paths outside the skill folder" — passed at the group's red, and the tests step accepted it: readSkillsInBuild at skills.ts:73 already rejects dot-dot segments and requires the .agents/skills/<skill>/ prefix; no red is due
- Task 9 `.bkit/core/engine/commands/workflow/skills.test.ts` "reports both prior build identifiers from current install bullets and current log filenames on resume" — passed at the group's red, and the tests step accepted it: skills.ts:92 already keeps sorted unique priorBuilds and readLogs and the pinned bullet's path matches the existing install pattern; no red is due

## Taken over

- Task 7 `.bkit/core/engine/commands/workflow/skills.test.ts` "recommends permanent when an earlier feature build-install-skills.md installed the skill" — taken over from Task 2; recorded `red` after the rewrite

  ```diff
   it("recommends permanent when an earlier feature build-install-skills.md installed the skill", async () => {
  -  const shapes = [
  -    "- `.agents/skills/keep-me/` — `owner/repo@keep-me`",
  +  const pinned = "- `.agents/skills/keep-me/` — `owner/repo@keep-me`";
  +  const older = [
       "- `keep-me` — `owner/repo@Hook Development`",
       "| `keep-me` | `owner/repo@keep-me` |",
       "keep-me — `owner/repo@keep-me`",
  +    "owner/repo@keep-me",
       "Installed `.agents/skills/keep-me/` for the feature.",
  +    "- `.agents/skills/keep-me` — `owner/repo@keep-me`",
     ];
  -  for (const shape of shapes) {
  +  const permanent = /keep-me[^\n]*recommend permanent[^\n]*earlier build/;
  +  const dropped = /keep-me[^\n]*don't promote/;
  +  for (const [shape, expected] of [
  +    [pinned, permanent],
  +    ...older.map((o) => [o, dropped] as const),
  +  ] as const) {
       const cwd = checkout({ folders: ["keep-me", "ignore-me"] });
       skillLog(
         cwd,
         "1111-earlier",
         "build-install-skills.md",
         `## Newly Installed\n\n${shape}\n  - \`ignore-me\`\nUse owner/repo@latest.\n`,
       );
       const r = await skillReport(cwd, "recommend");
       expect(r.code).toBe(0);
  -    expect(r.text).toMatch(/keep-me[^\n]*recommend permanent/);
  +    expect(r.text).toMatch(expected);
       expect(r.text).toMatch(/ignore-me[^\n]*don't promote/);
  -    expect(r.text).toMatch(/earlier|prior|previous/i);
       expect(called()).toEqual([]);
     }
   });
  ```

- Task 10 `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md" — taken over from Task 4; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md", () => {
     const source = readShip();
     const step = source.split(/## .*Step 7 —/)[1]!.split(/^## /m)[0]!;
     const recommend = step.indexOf("skills recommend");
     const prune = step.indexOf("skills prune");
     const finish = step.indexOf("steps finish");
     const summary = step.indexOf("workflows summary --workflow=ship");
     expect(recommend).toBeGreaterThanOrEqual(0);
     expect(prune).toBeGreaterThan(recommend);
     expect(finish).toBeGreaterThan(prune);
     expect(summary).toBeGreaterThan(finish);
     expect(step.slice(recommend, prune)).toContain('--fid="{FID}"');
     expect(step.slice(recommend, prune)).toContain('--month="{YYYYMM}"');
     expect(step.slice(prune, finish)).toContain(
       '--artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"',
     );
     expect(step).toMatch(
       /if \[ -s [^\n]*ship-prune-skills\.md|\*\*If\*\*[^\n]*(?:non-empty|nonempty)/,
     );
     expect(step).toContain("--step=ship-prune-skills");
     expect(step.slice(recommend, prune)).toMatch(/warn|warning/i);
     expect(step.slice(summary)).toMatch(/warn|warning/i);
     expect(step).toContain(
       "**If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.",
     );
  -  const keys = [...source.matchAll(/steps finish[^\n]*--step=(ship-[a-z-]+)/g)].map((m) => m[1]!);
  +  const keys = writtenStepKeys(fences(source).flatMap((fence) => fence.split("\n")));
     expect([...new Set(keys)].sort()).toEqual([...CANONICAL_SHIP_STEP_KEYS].sort());
   });
  ```

- Task 13 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:" — taken over from Task 3; recorded `red` after the rewrite

  ```diff
   it("bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:", () => {
     const prompt = (name: string) =>
       fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/prompts", `${name}.md`), "utf-8");
     const installer = prompt("bkit-build-install-skills");
     expect(installer).toContain("## Skills by Group");
     expect(installer).toMatch(/Newly Installed[\s\S]*\.agents\/skills\/\{skill\}\//);
     for (const name of [
       "bkit-build-plan-tests",
       "bkit-build-plan-tasks",
       "bkit-build-plan-gaps-remediate",
     ]) {
       const text = prompt(name);
       expect(text).toContain("Skills to read");
       expect(text).toContain("SKILL — read:");
  -    expect(text).toMatch(/not yet logged|already logged/);
  +    expect(text).not.toMatch(/not yet logged|already logged/);
  +    expect(text).toMatch(/each invocation|every invocation/i);
  +    expect(text).toMatch(/even when[^\n]*logged/i);
       expect(text).toMatch(/linked[\s\S]*\.md|\.md[\s\S]*linked/);
       expect(text).toContain("**External skills:");
       expect(text).not.toMatch(/^\s*- \*\*Skills:\*\*/m);
     }
     const remediation = prompt("bkit-build-plan-gaps-remediate");
     expect(remediation).toContain("Holistic");
     expect(remediation).toContain("Skills by Group");
   });
  ```

- Task 20 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md" — taken over from Task 4; recorded `red` after the rewrite

  ```diff
   it("bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md", () => {
     const source = fs.readFileSync(
       path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"),
       "utf-8",
     );
     const gate = source.split(/### .*Gate 6 —/)[1]!.split(/^## /m)[0]!;
     expect(gate).toMatch(/group/i);
     expect(gate).toContain("build-install-skills.md");
     const holistic = source.slice(
       source.indexOf("@bkit-build-plan-gaps-remediate", source.indexOf("Step 10 —")),
     );
  -  expect(holistic).toMatch(/Read:[^\n]*build-install-skills\.md/);
  -  expect(holistic).toMatch(/Read:[^\n]*if present/);
  +  const readLine = holistic
  +    .split("\n")
  +    .find((line) => /Read:[^\n]*build-plan-verify-holistic/.test(line))!;
  +  expect(readLine).toBeDefined();
  +  expect(readLine).not.toContain("build-install-skills.md");
  +  expect(readLine).not.toContain("build-brief-*.md");
  +  expect(readLine).toContain("docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md");
   });
  ```

- Task 19 `.bkit/core/engine/render/hosts.test.ts` "renders column-zero skill read examples and scoped read instructions for every build writer" — taken over from Task 11; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("renders column-zero skill read examples and scoped read instructions for every build writer", () => {
     const writers = [
       "bkit-build-plan-tests",
       "bkit-build-plan-tasks",
       "bkit-build-plan-gaps-remediate",
     ];
     const models = new Map(writers.map((name) => [name, "gpt-6-astra"]));
     for (const name of writers) {
       const source = fs.readFileSync(path.resolve(__dirname, "../../prompts", `${name}.md`), "utf-8");
       const rendered = [
         applyEffortRemap(substituteWorkflow(source, "github").output, effortMap, "claude"),
         applyT3(source, models, effortMap),
         applyCodexAgent(source, models, effortMap),
         applyOpencodeAgent(source, models, effortMap),
         applyAntigravityPrompt(source, models, effortMap),
       ];
       for (const text of rendered) {
         const unescaped = text.replace(/\\"/g, '"');
         // The output example shows the literal line at column zero with a backticked path.
         expect(unescaped, `${name} column-zero example`).toMatch(/^SKILL — read: `[^`\n]+`/m);
         // Read scope: only open tasks' skills, read before edits, never run scripts, one linked file.
         expect(unescaped, `${name} open tasks`).toMatch(/open task/i);
         expect(unescaped, `${name} before edits`).toMatch(/before (?:any )?(?:edit|coding|writing)/i);
         expect(unescaped, `${name} no scripts`).toMatch(
           /(?:never|not) (?:execute|run)[^\n]*script|scripts?[^\n]*(?:never|not) (?:executed|run)/i,
         );
         expect(unescaped, `${name} one linked file`).toMatch(/at most one[^\n]*linked/i);
  +      // A fresh invocation re-reads every briefed skill, even one an earlier invocation logged.
  +      expect(unescaped, `${name} re-read in each invocation`).toMatch(
  +        /before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged/i,
  +      );
  +      expect(unescaped, `${name} one log line per path per invocation`).toMatch(
  +        /one line per path per invocation/i,
  +      );
  +      expect(unescaped, `${name} no skip-if-logged`).not.toMatch(
  +        /skip[^\n]*(?:already|earlier)[^\n]*(?:logged|read)/i,
  +      );
       }
     }
     const remediation = fs.readFileSync(
       path.resolve(__dirname, "../../prompts", "bkit-build-plan-gaps-remediate.md"),
       "utf-8",
     );
     const rendered = [
       applyEffortRemap(substituteWorkflow(remediation, "github").output, effortMap, "claude"),
       applyT3(remediation, models, effortMap),
       applyCodexAgent(remediation, models, effortMap),
       applyOpencodeAgent(remediation, models, effortMap),
       applyAntigravityPrompt(remediation, models, effortMap),
     ];
     for (const text of rendered) {
       expect(text).toMatch(/gap's group|group of the gap|the gap's `?group/i);
       expect(text).toMatch(/earlier remediation rounds?/i);
  +    expect(text).toMatch(/read those paths even when earlier remediation rounds logged them/i);
     }
   });
  ```

- Task 22 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md" — taken over from Task 20; recorded `red` after the rewrite

  ```diff
   it("bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md", () => {
     const source = fs.readFileSync(
       path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"),
       "utf-8",
     );
     const gate = source.split(/### .*Gate 6 —/)[1]!.split(/^## /m)[0]!;
     expect(gate).toMatch(/group/i);
     expect(gate).toContain("build-install-skills.md");
     const holistic = source.slice(
       source.indexOf("@bkit-build-plan-gaps-remediate", source.indexOf("Step 10 —")),
     );
     const readLine = holistic
       .split("\n")
       .find((line) => /Read:[^\n]*build-plan-verify-holistic/.test(line))!;
     expect(readLine).toBeDefined();
     expect(readLine).not.toContain("build-install-skills.md");
  -  expect(readLine).toMatch(
  -    /glob `docs\/plans\/\{YYYYMM\}\/logs\/\{FID\}\/build-brief-\*\.md` \(if present\)/,
  -  );
  +  expect(readLine).not.toContain("build-brief-*.md");
  +  expect(readLine).toContain("docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md");
   });
  ```

