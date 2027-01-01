Verdict: FAIL
Fixed: 0

<!-- verdict:end -->

# Plan Gaps

## Required planned-test rewrites

Only the tests step may apply these. Each was run on a temporary copy of its test file, which was then deleted. No source change is needed for either.

### Rewrite 1 (Gap 1)

File `.bkit/core/engine/commands/workflow/runs.test.ts`, test `exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row`.

Replace only these lines (the second `revalidate` case):

```ts
    fakeGhBin({
      "pr-view": JSON.stringify(openPr({ headRefOid: "moved-head" })),
      "repo-view": "example/example",
      "run-list": "EXIT:4",
    });
    r = await revalidate();
    expect(r.code).toBe(80);
    expect(r.json).toMatchObject({ next: null });
```

with:

```ts
    // A `gh` that answers the PR query once and is gone when the probe polls.
    const vanishing = tmp("bkit-vanishing-gh-");
    const script = path.join(vanishing, "response.sh");
    fs.writeFileSync(
      script,
      [
        "#!/bin/sh",
        '[ "$1 $2" = "pr view" ] || exit 1',
        `/bin/rm "${vanishing}/gh"`,
        `printf '%s' '${JSON.stringify(openPr({ headRefOid: "moved-head" }))}'`,
      ].join("\n"),
    );
    fs.symlinkSync(FIXTURE_GH, path.join(vanishing, "gh"));
    // The fixture `gh` starts through `env bash`.
    fs.symlinkSync("/bin/bash", path.join(vanishing, "bash"));
    env({ PATH: vanishing, BKIT_FAKE_TOOL_SCRIPT: script });
    r = await revalidate();
    expect(r.code).toBe(80);
    expect(r.json).toMatchObject({ next: null, revalidated: true });
```

- `revalidated: true` shows that the exit 80 came from the probe and not from the earlier PR query, so the case is stricter than before.
- Result on the copy: 237 of 237 tests passed, and `prettier --check` passed.

### Rewrite 2 (Gap 2)

File `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`, test `one count covers refusals and failed merges: the workflow holds no routing block of its own`.

Replace only the `for` loop over `[command, flag, count]`:

```ts
    for (const [command, flag, count] of [
      [/"\{BKIT\}" runs revalidate\b/, '--file="{STATUS}"', 1],
      [/"\{BKIT\}" runs gate\b/, '--record="{STATUS}"', 2],
      [/"\{BKIT\}" prs merge\b/, '--file="{STATUS}"', 2],
    ] as const) {
      const calls = fences(shipMd).filter((f) => command.test(f));
      expect(calls, String(command)).toHaveLength(count);
      for (const call of calls) expect(call).toContain(flag);
    }
```

with:

```ts
    const gate = /"\{BKIT\}" runs gate\b/;
    for (const [source, command, flag, count] of [
      [shipMd, /"\{BKIT\}" runs revalidate\b/, '--file="{STATUS}"', 1],
      [step10, gate, '--record="{STATUS}"', 2],
      [shipMd, /"\{BKIT\}" prs merge\b/, '--file="{STATUS}"', 2],
    ] as const) {
      const calls = fences(source).filter((f) => command.test(f));
      expect(calls, String(command)).toHaveLength(count);
      for (const call of calls) expect(call).toContain(flag);
    }
    // The one gate call outside Step 10 reads the squash commit's CI after the merge.
    const outside = fences(shipMd).filter((f) => gate.test(f) && !fences(step10).includes(f));
    expect(outside, "runs gate outside Step 10").toHaveLength(1);
    expect(outside[0]).toContain("--capstone-only");
    expect(outside[0]).toContain('--record="{STATUS}"');
```

- `step10` is the constant the enclosing `describe` already declares.
- Step 10 is checked on its own for its two gate calls, and the one other call must be the post-merge `--capstone-only` one with `--record`.
- Result on the copy: 38 of 38 tests passed, and `prettier --check` passed.

## Remediation Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/testing.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
BLOCKED — Gap 1: TASK 2 `runs.test.ts` exit-80 test — the recorded planned test is wrong and only the tests step may rewrite it (see Rewrite 1); the file still has 2 failures, this timeout and `CLI: gh not on PATH exits 80; budget exhausted exits 1`, which passed with the other 236 on the copy carrying the rewrite
BLOCKED — Gap 2: TASK 4 `ci-dispatch-gate-alignment.test.ts` `runs gate` count — the recorded planned test is wrong and only the tests step may rewrite it (see Rewrite 2); the file still has 1 failure
BLOCKED — Gap 3: TASK 5 `pnpm bkit:gate:static-unit-integration` — not run here, because the orchestrator runs it at Step 12; it cannot pass until Rewrite 1 and Rewrite 2 are applied
