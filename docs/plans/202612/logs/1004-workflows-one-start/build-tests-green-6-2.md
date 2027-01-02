Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start stops ship when the prompt names dev or main without branch=" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ignores a merge target with a slash" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships a branch word next to a merge target" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ignores a merge target with a slash in its name" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start reads `branch` between `to` and a merge target" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks when a ship prompt names a merge target" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks when a merge target follows the branch to ship" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks about a merge target at the end of a sentence" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks about a word that ship does not know" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships without a question when it knows every word of the prompt" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships a branch of origin that this checkout never fetched" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start refuses dev, main and a missing branch after --branch=" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start takes an answer that names a branch only origin has" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start offers the branches of the issue that only origin has" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks when origin cannot be read" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start works on the feature a bare feature id names when only its branch exists" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start says that the branch of the checkout cannot be chosen for another issue" | red | passed |
| 22 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "ship writes the session prompt to a file and passes it to `workflows start`" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks ship for the issue when a bare number is all that the prompt names" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships the issue that answers a lone bare number" | red | passed |

## Gaps

None.

## Taken over

- Task 19 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start stops ship when the prompt names dev or main without branch=" — taken over from Task 11; recorded `red` after the rewrite

  ```diff
     it("workflows start stops ship when the prompt names dev or main without branch=", async () => {
       const results: object[] = [];
       for (const shared of ["main", "dev"]) {
         const t = startRepo();
         t.branch("main");
         t.branch(BRANCH);
         const r = await t.session("ship", `/bkit-ship #101 ${shared}`).start();
         const { route, message, shipBranch } = r.json;
         results.push({ shared, code: r.code, route, message, shipBranch, locks: t.locks() });
       }
       expect(results).toEqual(
         ["main", "dev"].map((shared) => ({
           shared,
           code: 0,
           route: "stop",
           message: expect.stringContaining(`refusing to ship ${shared}`),
           shipBranch: null,
           locks: [],
         })),
       );
   
       const into = startRepo();
       into.branch(BRANCH);
  -    const merged = await into.session("ship", "/bkit-ship #101 to dev").start();
  -    expect(merged.code, merged.err).toBe(0);
  -    expect(merged.json).toMatchObject({ route: "go", shipBranch: BRANCH });
  +    expect(await askShip(into, "#101 to dev")).toEqual(branchAsk([BRANCH]));
   
       const debugging = startRepo();
       debugging.branch("main");
       const debug = await debugging.session("debug", "/bkit-debug #101 main").start();
       expect(debug.code, debug.err).toBe(0);
       expect(debug.json).toMatchObject({ route: "go", namedBranch: null, branch: "dev" });
     });
  ```

- Task 19 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ignores a merge target with a slash" — taken over from Task 16; recorded `red` after the rewrite

  ```diff
     it("workflows start ignores a merge target with a slash", async () => {
       const targets = [
         "to release/2.0",
         "onto the `release/2.0` branch",
         "into (release/2.0).",
         "to origin/release/2.0",
       ];
  -    const cases: Cases = targets.map((words) => [`#101 ${words}`, BRANCH]);
  -    expect(await shipped(cases, [BRANCH, "release/2.0"])).toEqual(without(cases));
  +    const t = withBranches([BRANCH, "release/2.0"]);
  +    for (const words of targets) {
  +      const prompt = `#101 ${words}`;
  +      expect(await askShip(t, prompt), prompt).toEqual(branchAsk(["release/2.0", BRANCH]));
  +    }
     });
  ```

- Task 19 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships a branch word next to a merge target" — taken over from Task 16; recorded `red` after the rewrite

  ```diff
     it("workflows start ships a branch word next to a merge target", async () => {
  -    const words = [
  -      "hotfix-login to dev",
  -      "#101 hotfix-login to main",
  -      "#101 hotfix-login into the dev branch",
  -      "#101 hotfix-login onto `staging`.",
  -      "#101 hotfix-login to release/2.0",
  +    const prompts: Array<[prompt: string, offered: string[]]> = [
  +      ["hotfix-login to dev", ["hotfix-login"]],
  +      ["#101 hotfix-login to main", ["hotfix-login", BRANCH]],
  +      ["#101 hotfix-login into the dev branch", ["hotfix-login", BRANCH]],
  +      ["#101 hotfix-login onto `staging`.", ["hotfix-login", "staging", BRANCH]],
  +      ["#101 hotfix-login to release/2.0", ["hotfix-login", "release/2.0", BRANCH]],
       ];
  -    const cases: Cases = words.map((w) => [w, "hotfix-login"]);
  -    const names = ["main", BRANCH, "hotfix-login", "staging", "release/2.0"];
  -    expect(await shipped(cases, names)).toEqual(without(cases));
  +    const t = withBranches(["main", BRANCH, "hotfix-login", "staging", "release/2.0"]);
  +    for (const [prompt, offered] of prompts)
  +      expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offered));
     });
  ```

- Task 19 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ignores a merge target with a slash in its name" — taken over from Task 17; recorded `red` after the rewrite

  ```diff
     it("workflows start ignores a merge target with a slash in its name", async () => {
  -    const targets = [
  -      "to release/1.0",
  -      "into release/1.0",
  -      "onto the release/1.0",
  -      `${BRANCH} to release/1.0`,
  +    const targets: Array<[words: string, offered: string[]]> = [
  +      ["to release/1.0", ["release/1.0", BRANCH]],
  +      ["into release/1.0", ["release/1.0", BRANCH]],
  +      ["onto the release/1.0", ["release/1.0", BRANCH]],
  +      [`${BRANCH} to release/1.0`, [BRANCH, "release/1.0"]],
       ];
  -    const cases: Cases = targets.map((words) => [`#101 ${words}`, BRANCH]);
  -    expect(await shipped(cases, [BRANCH, "release/1.0"])).toEqual(without(cases));
  +    const t = withBranches([BRANCH, "release/1.0"]);
  +    for (const [words, offered] of targets) {
  +      const prompt = `#101 ${words}`;
  +      expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offered));
  +    }
     });
  ```

