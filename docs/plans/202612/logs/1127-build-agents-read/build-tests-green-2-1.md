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
| 6 | `.bkit/core/engine/commands/workflow/context.test.ts` "accepts mixed bare and quoted dotted group paths while rejecting traversal" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/skills.test.ts` "retains dotted skill rows from current install bullets and linked Markdown reads" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/skills.test.ts` "recommends permanent when an earlier feature build-install-skills.md installed the skill" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/skills.test.ts` "ignores linked skill reads with dot-dot segments or paths outside the skill folder" | passed-accepted | passed |
| 8 | `.bkit/core/engine/commands/workflow/skills.test.ts` "returns structured recommendations without an artifact and skips a missing registry" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/skills.test.ts` "reports both prior build identifiers from current install bullets and current log filenames on resume" | passed-accepted | passed |
| 10 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md" | taken-over | passed |
| 10 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "reports current recommendations and reasons only on successful evaluation" | red | passed |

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

