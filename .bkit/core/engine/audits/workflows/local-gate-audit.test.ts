// audits/workflows/local-gate-audit.test.ts
//
// Prompts and workflows name a `bkit:gate*` script and `package.json` defines it; no
// call site inlines a gate command (an `if [ -f turbo.json ] … else jq -e
// ".scripts[…]"` probe).
//
// Narrow: PRESENCE of the indirection, not behaviour of the gate.
// What the scripts actually run is the consumer's, and is asserted where it is
// owned — BKIT_GATE_SCRIPTS (install default) and install/modules/index.integration.test.ts.

import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

import { debugStart } from "../../commands/workflow/status.js";
import { parseFlags } from "../../commands/lib.js";
import { COMMANDS } from "../../commands/registry.js";
import { loopFixture } from "../../../../../tests/fixtures/loop-router.js";
import {
  BKIT_BUILD_GATES,
  BKIT_DEBUG_GATES,
  BKIT_GATE_SCRIPTS,
  BKIT_GROUP_GATES,
} from "../../install/manifest.js";
import { getPromptsRoot, getWorkflowsRoot } from "../../shared/package-roots";

const REPO_ROOT = path.resolve(__dirname, "../../../../..");
const PROMPTS_DIR = getPromptsRoot();
const WORKFLOWS_DIR = getWorkflowsRoot();

it("bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its ten test or push exit lists", () => {
  const text = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf8");
  expect(text.match(/exit 81[^\n]*end turn[^\n]*re-run/g)).toHaveLength(1);
  const start = text.search(/^## .*Step 1 —/m);
  expect(start).toBeGreaterThan(0);
  expect(text.slice(0, start)).toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
  expect(text.slice(start)).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
  const greenRoutes = [...text.matchAll(/tests green[^\n]*\n\s*```([\s\S]*?)(?=\n\d+\.|\n###)/g)];
  expect(greenRoutes).toHaveLength(2);
  for (const route of greenRoutes) expect(route[1]).not.toMatch(/exit >= 2/);
  const sites = commandRoutes(text, /tests (?:run|red|green)\b|branches push\b/);
  expect(sites).toHaveLength(10);
  for (const site of sites) {
    expect(site.route).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
    expect(site.route).not.toMatch(/exit >= 2/);
  }
  const catalog = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf8");
  expect(catalog).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
  expect(catalog).toContain("1-minute");
  expect(catalog).toContain("tests red");
  expect(catalog).toContain("tests green");
});

it("bkit-build.md exit 81 re-run outranks every step route Else", () => {
  const text = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf8");
  const commands = text.split("\n").find((line) => line.startsWith("- **Commands:**"));
  expect(commands, "header Commands bullet").toBeDefined();
  const rule = commands!.slice(commands!.indexOf("exit 81"));
  expect(rule).toMatch(/end turn[^\n]*re-run/);
  expect(rule).toMatch(/(?:before|outranks?|precedes?|ahead of|takes precedence)[^\n]*Route/i);
  expect(rule).toMatch(/Else/);
  const sites = commandRoutes(text, /tests (?:run|red|green)\b|branches push\b/);
  const withElse = sites.filter(({ route }) => /\*\*Else\*\* → \*\*Failure Path\*\*/.test(route));
  expect(withElse).toHaveLength(10);
  for (const { route } of withElse) {
    expect(route).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
  }
});

it("workflow Commands exit 81 precedence exempts blocks whose Route names its own exit 81 route", () => {
  for (const name of [
    "bkit-auto.md",
    "bkit-build.md",
    "bkit-debug.md",
    "bkit-design.md",
    "bkit-plan.md",
    "bkit-ship.md",
  ]) {
    const text = fs.readFileSync(path.join(WORKFLOWS_DIR, name), "utf8");
    const commands = text.split("\n").find((line) => line.startsWith("- **Commands:**"));
    expect(commands, `${name} header Commands bullet`).toBeDefined();
    const rule = commands!.slice(commands!.indexOf("exit 81"));
    expect(rule, `${name} exit 81 exemption`).toMatch(
      /unless[^\n]*\*\*Route\*\*[^\n]*own exit 81 route/i,
    );
  }
  for (const [name, expected] of [
    ["bkit-build.md", 1],
    ["bkit-debug.md", 2],
  ] as const) {
    const text = fs.readFileSync(path.join(WORKFLOWS_DIR, name), "utf8");
    const dispatchSites = commandRoutes(text, /runs dispatch\b/);
    expect(dispatchSites, `${name} runs dispatch blocks`).toHaveLength(expected);
    for (const { route } of dispatchSites) {
      expect(route, `${name} runs dispatch exit 81 route`).toMatch(
        /exit (?:80 \*\*or\*\* 81|81 \*\*or\*\* 80)[^\n]*\*\*CI wait turn-loop\*\*/,
      );
    }
  }
});

it("loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate", async () => {
  for (const [loop, step, base] of [
    ["verify", "build-group-gate-1", "group"],
    ["holistic", "build-holistic-gate", "feature-base"],
  ] as const) {
    const f = loopFixture();
    try {
      f.check(loop, "FAIL");
      f.gate(loop, "FAIL");
      const result = await f.next(loop);
      expect(result.code, result.err).toBe(0);
      const words = String(result.json.gateCommand)
        .match(/(?:'[^']*'|[^\s'])+/g)!
        .map((word) => word.replaceAll("'", ""));
      expect(words.slice(0, 3)).toEqual(["/opt/test/bkit", "tests", "run"]);
      const flags = parseFlags(
        words.slice(3),
        COMMANDS.find((command) => command.noun === "tests")!.verbs.run!.flags,
      );
      const bases = { group: f.sha, "feature-base": "feature-base" };
      expect(flags).toEqual({
        gate: ["bkit:gate:static-unit"],
        workflow: "build",
        step: `${step}-fix`,
        attempt: "1",
        file: f.file,
        log: path.join(f.logs, `${step}-1-fix.log`),
        changedSince: bases[base],
        sincePassOf: `${step},${step}-fix`,
      });
      const text = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf8");
      const context = text.match(
        /Invoke `@bkit-build-plan-gaps-remediate`[^\n]*\n\s*Context: ([^\n]+)/,
      )![1]!;
      expect(context).toContain(
        "supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic",
      );
      expect(context).toContain("`GATE_VERDICT` = FAIL");
    } finally {
      f.cleanup();
    }
  }
});

// The canonical authoring surfaces. Host renders under .claude/ .cursor/
// .opencode/ are generated from these by `bkit install` and are not inspected.
function canonicalFiles(): Array<{ rel: string; body: string }> {
  const out: Array<{ rel: string; body: string }> = [];
  for (const dir of [PROMPTS_DIR, WORKFLOWS_DIR]) {
    for (const name of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
      const abs = path.join(dir, name);
      out.push({ rel: path.relative(REPO_ROOT, abs), body: fs.readFileSync(abs, "utf-8") });
    }
  }
  for (const rel of [".bkit/core/.bkit/workflows.md", ".bkit/core/.bkit/prompts.md"]) {
    out.push({ rel, body: fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8") });
  }
  return out;
}

// A toolchain command inlined at a call site. `--filter='...[origin/dev]'` is
// turbo's affected-package selector; `jq -e '.scripts[` is the probe half of an
// inlined script-name fallback. Either one reappearing means someone re-inlined the gate.
const BANNED = [
  { pattern: "pnpm turbo", why: "names a task runner instead of a bkit:gate* script" },
  { pattern: "--filter='...[origin/dev]'", why: "turbo affected-selector inlined at a call site" },
] as const;

// Occurrences that are NOT a re-inlined gate, each with its reason. Any other banned
// occurrence fails the audit.
const EXEMPT: Array<{ rel: string; pattern: string; context: string }> = [
  {
    rel: ".bkit/core/.bkit/workflows.md",
    pattern: "pnpm turbo",
    context:
      "§ Local gate scripts — shows the turbo form as an example of what a consumer PUTS IN the script value, which is the point of the indirection",
  },
  {
    rel: ".bkit/core/.bkit/workflows.md",
    pattern: "--filter='...[origin/dev]'",
    context: "§ Local gate scripts — same example",
  },
];

function isExempt(rel: string, pattern: string): boolean {
  return EXEMPT.some((e) => e.rel === rel && e.pattern === pattern);
}

/** Keep each command fence together with its own following decision list. */
function commandRoutes(body: string, call: RegExp): Array<{ block: string; route: string }> {
  return [...body.matchAll(/^[ \t]*```bash\n([\s\S]*?)^[ \t]*```/gm)]
    .filter((match) => call.test(match[1]!))
    .map((match) => ({
      block: match[1]!,
      route: body.slice(match.index + match[0].length).split(/^[ \t]*```|^#{1,6} /m)[0]!,
    }));
}

/** The route's own exit 81 line, else the workflow's Commands bullet when it carries the one rule. */
function waitLineOf(route: string, body?: string): string | undefined {
  const local = route.split("\n").find((line) => /exit\s+`?81\b/i.test(line));
  const commands = (body ?? "")
    .split("\n")
    .find((line) => line.startsWith("- **Commands:**") && /exit 81[^\n]*end turn/.test(line));
  return local ?? commands;
}

function expectWaitRoute(route: string, site: string, body?: string): void {
  expect(route, site).toMatch(/(?:Route|Decide)[^\n]*:/);
  const wait = waitLineOf(route, body);
  expect(wait, site).toBeDefined();
  expect(wait, site).toMatch(/end (?:the )?turn/i);
  expect(wait, site).toMatch(/re-run (?:this |the )?block/i);
  const otherwise = route.indexOf("**Else**");
  expect(
    otherwise < 0 || route.indexOf(wait ?? "") < otherwise,
    `${site}: wait precedes Else`,
  ).toBe(true);
}

function expectExit81Route(route: string, site: string, body?: string): void {
  const wait = waitLineOf(route, body);
  expect(wait, site).toBeDefined();
  expect(wait, site).toMatch(/end (?:the )?turn/i);
  expect(wait, site).toMatch(/re-run (?:this |the )?block/i);
  const waitIdx = route.indexOf(wait ?? "");
  const otherwise = route.indexOf("**Else**");
  expect(otherwise < 0 || waitIdx < otherwise, `${site}: wait precedes Else`).toBe(true);
  const failure = route.indexOf("**Failure Path**");
  expect(failure < 0 || waitIdx < failure, `${site}: wait precedes Failure Path`).toBe(true);
}

/** Canonical files that contain a banned pattern without an exemption for it. */
function unexemptedHits(pattern: string): string[] {
  return canonicalFiles()
    .filter((f) => f.body.includes(pattern) && !isExempt(f.rel, pattern))
    .map((f) => f.rel);
}

/** The repo's own `package.json` scripts. */
function declaredScripts(): Record<string, string> {
  const pkg = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "package.json"), "utf-8")) as {
    scripts?: Record<string, string>;
  };
  return pkg.scripts ?? {};
}

/**
 * `pnpm <script>` calls inside a seeded default gate (where this repo still runs bkit's
 * default) that name neither a pnpm subcommand, a script declared here, nor another gate.
 */
function unresolvedGateCalls(declared: Record<string, string>, subcommands: Set<string>): string[] {
  const out: string[] = [];
  for (const [name, value] of Object.entries(BKIT_GATE_SCRIPTS)) {
    // Only meaningful where this repo still runs bkit's default.
    const runsDefault = declared[name] === value;
    const called = [...value.matchAll(/\bpnpm ([\w:-]+)/g)].map((m) => m[1]!);
    for (const script of called.filter((c) => runsDefault && !subcommands.has(c))) {
      const known = script in declared || script in BKIT_GATE_SCRIPTS;
      if (!known)
        out.push(`${name} chains \`pnpm ${script}\`, which is neither declared nor a gate`);
    }
  }
  return out;
}

// Call sites that MUST dispatch through a named gate, and which one.
const GATE_CALLERS: ReadonlyArray<readonly [string, string]> = [
  // Hooks run the same scripts as the agents.
  [".bkit/templates/.husky/pre-commit", "pnpm bkit:gate:format"],
  [".bkit/templates/.husky/pre-push", "bkit ci push-gate --gate=bkit:gate:static-unit"],
  [".bkit/templates/.husky/pre-push", "bkit ci push-gate --gate=bkit:gate:static"],
  [".bkit/templates/.husky/pre-push", "bkit ci push-gate --gate=bkit:gate:min"],
  // Agent steps check their own change through `bkit tests changed`, which runs
  // `bkit:gate:changed` when declared and the named fallback gate otherwise.
  [".bkit/core/prompts/bkit-build-plan-gaps-remediate.md", "--fallback=bkit:gate:static-unit`"],
  [".bkit/core/prompts/bkit-debug-failure-remediate.md", "--fallback=bkit:gate:static-unit`"],
  [".bkit/core/prompts/bkit-debug-failure-soak.md", "--fallback=bkit:gate:static-unit`"],
  [".bkit/core/prompts/bkit-ship-conflict-resolve.md", "pnpm bkit:gate:install-static-unit-build"],
  // bkit-build.md / bkit-debug.md are NOT listed: they run the gate through
  // `bkit tests run --gate=<candidate>...`, which picks the deepest declared
  // candidate itself. The PROBES block below covers them.
];

const validTimer = (text: string) => {
  const observations = commandRoutes(text, /\btests progress\b/);
  return (
    observations.some(
      ({ block, route }) =>
        ["--who=", "--checkout=", "--invocation=", "--budget-ms=", "--snapshot="].every((flag) =>
          block.includes(flag),
        ) &&
        /remainingMs/.test(route) &&
        /(?:expir|fallback)/i.test(route),
    ) &&
    /(?:configured|provides|has)[^\n]*(?:fallback|timer|budget)/i.test(text) &&
    /(?:unknown|unverified)[^\n]*(?:charg|consum|expir)/i.test(text) &&
    /(?:unconfigured|no (?:fallback|timer)|without (?:a )?(?:fallback|timer))[^\n]*(?:wait|host)/i.test(
      text,
    )
  );
};

const ordered = (body: string) => {
  const process = body.slice(body.indexOf("**Process:**"));
  // The gap fixer runs `bkit tests changed`; the code helper runs its own checks.
  const checks = process.search(/Run `bkit tests changed |Run your tasks' `TEST FIRST` files/);
  const final = [...process.matchAll(/set `Verdict`/gi)].at(-1)?.index ?? -1;
  const stop = process.lastIndexOf("STOP");
  return (
    checks >= 0 &&
    final > checks &&
    stop > final &&
    !/tests (?:run|changed)|pnpm [^\n]*gate/.test(process.slice(final))
  );
};

const noFixReturns = (body: string) =>
  /(?:no (?:source |code )?change|no.fix|Fixed[^\n]*0)[^\n]*(?:return|caller|workflow)/i.test(
    body,
  ) &&
  /(?:changed source|source changed|code changed|made (?:a )?fix)[^\n]*(?:group gate|holistic gate)/i.test(
    body,
  );

describe("bkit-local-gate-audit (#437)", () => {
  it("configured helper fallback consumes exact wait accounting and preserves unverified expiry", () => {
    const body = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf8");
    expect(validTimer(body)).toBe(true);
    expect(validTimer(body.replaceAll("tests progress", "tests jump"))).toBe(false);
    expect(validTimer(body.replaceAll("remainingMs", "elapsedMs"))).toBe(false);
    expect(validTimer(body.replaceAll("--invocation=", "--unused="))).toBe(false);
    const helperDispatch = body
      .split(/\n(?=\d+\. )/)
      .filter((part) => /Invoke `@bkit-build-plan-(?:tasks|gaps-remediate)`/.test(part));
    expect(helperDispatch.length).toBeGreaterThanOrEqual(2);
    const observedName = commandRoutes(body, /\btests progress\b/)[0]?.block.match(
      /--who="?(\{[A-Z_]+\})/,
    )?.[1];
    expect(observedName).toBeDefined();
    for (const dispatch of helperDispatch) {
      expect(dispatch).toMatch(/(?:Helper|helper)[^\n]*(?:identity|who|name)/);
      expect(dispatch).toContain(observedName);
    }
    const gaps = fs.readFileSync(
      path.join(PROMPTS_DIR, "bkit-build-plan-gaps-remediate.md"),
      "utf8",
    );
    expect(gaps).toMatch(/tests changed[^\n]*--who=/);
    expect(gaps.match(/tests changed[^\n]*--who="?(\{[A-Z_]+\})/)?.[1]).toBe(observedName);
    for (const prompt of ["bkit-build-plan-tasks.md", "bkit-build-plan-gaps-remediate.md"]) {
      const source = fs.readFileSync(path.join(PROMPTS_DIR, prompt), "utf8");
      const generator = source.match(/LOCAL_STACK_LOCK_WHO="(\{[A-Z_]+\})" pnpm bkit:generate/);
      expect(generator?.[1], prompt).toBe(observedName);
      expect(source, prompt).toMatch(/(?:supplied|Context)[^\n]*(?:identity|who|name)/);
    }
  });

  it("build helpers complete required checks before finalizing and stop after verdict", () => {
    for (const prompt of ["bkit-build-plan-tasks.md", "bkit-build-plan-gaps-remediate.md"]) {
      const source = fs.readFileSync(path.join(PROMPTS_DIR, prompt), "utf8");
      expect(ordered(source), prompt).toBe(true);
      expect(
        ordered(
          source
            .replace(/set `Verdict`/gi, "Write `Verdict`")
            .replace("**Process:**", "**Process:**\nSet `Verdict` now."),
        ),
        prompt,
      ).toBe(false);
      expect(
        ordered(source.replace(/(?=> ⛔ \*\*STOP\*\*)/, "Run bkit tests changed.\n\n")),
        prompt,
      ).toBe(false);
      expect(ordered(`${source}\nRun bkit tests changed.`), prompt).toBe(false);
      expect(source, prompt).toMatch(
        /(?:after|once)[^\n]*(?:final|Verdict)[^\n]*(?:stop|end)|(?:stop|end)[^\n]*(?:after|once)[^\n]*(?:final|Verdict)/i,
      );
    }
  });

  it("no-fix remediation returns to workflow-owned gates and diagnostic passes retain red routing", () => {
    const build = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf8");
    const fix = fs.readFileSync(
      path.join(PROMPTS_DIR, "bkit-build-plan-gaps-remediate.md"),
      "utf8",
    );
    expect(noFixReturns(fix)).toBe(true);
    expect(
      noFixReturns(fix.replace(/(?:no (?:source |code )?change|no.fix|Fixed[^\n]*0)/gi, "nothing")),
    ).toBe(false);
    const base = commandRoutes(build, /\btests base\b/);
    expect(base).toHaveLength(1);
    expect(base[0]!.block).toContain("--diagnose");
    expect(build).toMatch(
      /diagnostic[^\n]*(?:original|red)[^\n]*(?:retain|remain|preserv)|(?:original|red)[^\n]*(?:retain|remain|preserv)[^\n]*diagnostic/i,
    );
    expect(
      commandRoutes(build, /\btests run\b/).some(({ block }) =>
        block.includes("build-group-gate-"),
      ),
    ).toBe(true);
    expect(
      commandRoutes(build, /\btests run\b/).some(({ block }) =>
        block.includes("build-holistic-gate"),
      ),
    ).toBe(true);
    expect(build).toContain("VERIFY_GAPS");
  });

  it("a build close push retry does not repeat workflow close or lose its outputs", () => {
    const body = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf-8");
    const closeBlocks = commandRoutes(body, /\bworkflows close\b/).filter(
      ({ block }) => !block.includes("--ending=held"),
    );
    expect(closeBlocks).toHaveLength(1);
    const close = closeBlocks[0]!;
    expect(close.block).toContain("--final-return");
    expect(close.block).not.toMatch(/\bbranches push\b|\blocks release\b/);
    const closeAt = body.indexOf(close.block);
    const pushBlocks = commandRoutes(body.slice(closeAt), /\bbranches push\b/);
    expect(pushBlocks).toHaveLength(1);
    const push = pushBlocks[0]!;
    expect(push.block).not.toMatch(/\broadmap mirror\b|\bworkflows close\b|\blocks release\b/);
    expectWaitRoute(push.route, "build close push-only retry", body);
    const pushAt = body.indexOf(push.block, closeAt);
    expect(body.lastIndexOf("roadmap mirror", pushAt)).toBeGreaterThanOrEqual(0);
    const retained = body.slice(closeAt + close.block.length, pushAt);
    expect(retained).toMatch(/`commentFile`[^\n]*`CLOSE_COMMENT_FILE`/);
    expect(close.block).not.toContain("--post");
    expect(body).toMatch(
      /issues comment[^\n]*--step-title="Create PR"[^\n]*--body-file="\{CLOSE_COMMENT_FILE\}"/,
    );
    expect(body).toMatch(/Hold this report's `commentFile`[^\n]*`tracker`[^\n]*`CLOSE_TRACKER`/);
    expect(retained).toMatch(/`finalReturn`[^\n]*`FINAL_RETURN`/);
    const release = commandRoutes(body.slice(pushAt), /\blocks release\b/);
    expect(release).toHaveLength(1);
    expect(body.indexOf(release[0]!.block, pushAt)).toBeGreaterThan(
      pushAt + push.block.length + push.route.length,
    );
    expect(push.route).toMatch(/exit 0[^\n]*(?:continue|next|release)/i);
  });

  it("every prompt that runs bkit tests changed routes exit 81 to a re-run of the command", () => {
    const callers = GATE_CALLERS.filter(([, call]) => call.startsWith("--fallback=bkit:gate:"));
    expect(callers).toHaveLength(3);
    for (const [rel, call] of callers) {
      const body = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
      const steps = body.split(/\n(?=\d+\. )/);
      const step = steps.find((part) => part.includes(call));
      expect(step, rel).toBeDefined();
      expect(step, rel).toMatch(/\btests changed\b/);
      expect(step, rel).toMatch(/(?:exit(?:s)?|exit code)\s+`?81\b/i);
      expect(step, rel).toMatch(/(?:re-run|rerun|run (?:it|the command|that command) again)/i);
    }
  });

  it("the code helper checks its own files and starts no gate", () => {
    const name = "bkit-build-plan-tasks";
    for (const rel of [
      `.bkit/core/prompts/${name}.md`,
      `.claude/agents/${name}.md`,
      `.cursor/agents/${name}.md`,
      `.opencode/agents/${name}.md`,
      `.codex/agents/${name}.toml`,
      `.agents/plugins/bkit/agents/${name}.md`,
    ]) {
      const body = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
      expect(body, rel).not.toContain("bkit:gate:static");
      const steps = body.slice(body.indexOf("**Process:**"));
      // `bkit tests changed` may be named only to forbid it.
      for (const line of steps.split("\n").filter((l) => l.includes("tests changed")))
        expect(line, rel).toMatch(/NEVER/);
      expect(steps, rel).toMatch(/`TEST FIRST` (?:test )?files/);
      expect(steps, rel).toContain("bkit:lint:file");
      expect(steps, rel).toMatch(/type[ -]?check/i);
      expect(steps, rel).toContain("RUN — {command}");
      expect(steps, rel).toMatch(/NEVER hand back[^\n]*(?:alive|running|runs)/i);
      for (const verdict of ["PASS", "FAIL"]) {
        const line = steps.split("\n").find((l) => l.trim().startsWith(`- \`${verdict}\` =`));
        expect(line, `${rel}: no ${verdict} line`).toBeDefined();
        expect(line, `${rel}: ${verdict}`).toMatch(/\btests?\b/i);
      }
    }
  });

  it("every fixing helper logs each run before it starts", () => {
    const runLines = (name: string) => {
      const body = fs.readFileSync(path.join(PROMPTS_DIR, `${name}.md`), "utf-8");
      const [steps, output] = body.slice(body.indexOf("**Process:**")).split("**Output format:**");
      const lines = steps!.split("\n").filter((line) => line.includes("RUN — {command}"));
      expect(lines.length, `${name}: no RUN log line`).toBeGreaterThan(0);
      const text = lines.join("\n");
      expect(text, name).toMatch(/before each run/i);
      expect(text, name).toMatch(/again after exit `?81/i);
      expect(output, `${name}: the log format names no RUN entry`).toContain("RUN — {command}");
      return text;
    };
    runLines("bkit-debug-failure-remediate");
    runLines("bkit-debug-failure-soak");
    const fixer = runLines("bkit-build-plan-gaps-remediate");
    expect(fixer).toContain("bkit:generate");
    expect(fixer).toMatch(/group[^\n]*gate/i);
    expect(fixer).toMatch(/holistic gate/i);
  });

  it("the code helper sets a report path for each single-file test run", () => {
    const name = "bkit-build-plan-tasks";
    const command = 'BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file {file}';
    for (const rel of [
      `.bkit/core/prompts/${name}.md`,
      `.claude/agents/${name}.md`,
      `.cursor/agents/${name}.md`,
      `.opencode/agents/${name}.md`,
      `.codex/agents/${name}.toml`,
      `.agents/plugins/bkit/agents/${name}.md`,
    ]) {
      const body = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
      const steps = body.slice(body.indexOf("**Process:**")).split("**Output format:**")[0]!;
      const lines = steps.split("\n").filter((line) => line.includes("bkit:test:file"));
      expect(lines.length, `${rel}: no single-file test step`).toBeGreaterThan(0);
      // Without a report path, the shipped Vitest example writes its report over the test file.
      for (const line of lines) expect(line, rel).toContain(command);
    }
  });

  it("every run log line leaves out environment values", () => {
    const line = "`RUN — {command}` without secret values to the log with Bash `echo '…'>>`";
    // Each prompt and its installed agent names; the gap fixer also ships a raised-limit copy.
    for (const [name, ...copies] of [
      ["bkit-build-plan-tasks", "bkit-build-plan-tasks"],
      [
        "bkit-build-plan-gaps-remediate",
        "bkit-build-plan-gaps-remediate",
        "bkit-build-plan-gaps-remediate-raised",
      ],
      ["bkit-debug-failure-remediate", "bkit-debug-failure-remediate"],
      ["bkit-debug-failure-soak", "bkit-debug-failure-soak"],
    ]) {
      for (const rel of [
        `.bkit/core/prompts/${name}.md`,
        ...copies.flatMap((copy) => [
          `.claude/agents/${copy}.md`,
          `.cursor/agents/${copy}.md`,
          `.opencode/agents/${copy}.md`,
          `.codex/agents/${copy}.toml`,
          `.agents/plugins/bkit/agents/${copy}.md`,
        ]),
      ]) {
        const body = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
        const asks = body.split("\n").filter((text) => text.includes("append `RUN — {command}`"));
        expect(asks.length, `${rel}: no RUN log line`).toBeGreaterThan(0);
        // Single quotes keep the shell from filling a value into the committed report.
        for (const ask of asks) expect(ask, rel).toContain(line);
      }
    }
  });

  describe("no toolchain command is inlined at a call site", () => {
    for (const { pattern, why } of BANNED) {
      it(`\`${pattern}\` appears nowhere unexempted — ${why}`, () => {
        expect(unexemptedHits(pattern)).toEqual([]);
      });
    }
  });

  describe("every call site dispatches through a named gate", () => {
    for (const [rel, call] of GATE_CALLERS) {
      it(`${rel} runs \`${call}\``, () => {
        const body = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
        expect(body).toContain(call);
      });
    }
  });

  it("every gate a call site names is one install actually seeds", () => {
    const seeded = new Set(Object.keys(BKIT_GATE_SCRIPTS));
    const named = new Set(
      GATE_CALLERS.map(([, call]) =>
        call.replace(/^(pnpm |--fallback=|bkit ci push-gate --gate=)/, "").replace(/`$/, ""),
      ),
    );
    for (const name of named) expect(seeded).toContain(name);
  });

  // Workflows never run a gate script themselves: `bkit tests run` owns the
  // descending probe, the saved log and the "nothing declared" refusal. A
  // workflow that runs `pnpm bkit:gate:*` or `eval`s a resolved command is the
  // copy this audit exists to stop — and `eval ""` exits 0, reading as a clean run.
  it("workflows run the local gate only through `bkit tests run`", () => {
    for (const name of fs.readdirSync(WORKFLOWS_DIR).filter((f) => f.endsWith(".md"))) {
      const body = fs.readFileSync(path.join(WORKFLOWS_DIR, name), "utf-8");
      expect(body, `${name} runs a gate script directly`).not.toMatch(/pnpm (run )?bkit:gate/);
      expect(body, `${name} evals a command`).not.toMatch(/(^|[;&|(\s])eval\s/m);
    }
  });

  // Every call site shares one contract: pass the candidates in descending depth,
  // and `bkit tests run` runs the first the consumer declares. Order IS the contract.
  // `step` picks the call site by its `--step=` flag.
  const PROBES = [
    {
      workflow: "bkit-build.md",
      step: "build-run-tests",
      gates: BKIT_BUILD_GATES,
      stopsAt: "integration",
      sites: 1,
    },
    {
      workflow: "bkit-build.md",
      step: "build-group-gate-",
      gates: BKIT_GROUP_GATES,
      stopsAt: "unit",
      sites: 1,
    },
    {
      workflow: "bkit-build.md",
      step: "build-holistic-gate ",
      gates: BKIT_GROUP_GATES,
      stopsAt: "unit",
      sites: 1,
    },
    { workflow: "bkit-debug.md", step: "", gates: BKIT_DEBUG_GATES, stopsAt: "live", sites: 1 },
  ] as const;

  it("every tests run call site routes exit 81 to a re-run of its block", () => {
    for (const { workflow, step, sites } of PROBES) {
      const body = fs.readFileSync(path.join(WORKFLOWS_DIR, workflow), "utf-8");
      const routes = commandRoutes(body, /\btests run\b/).filter(({ block }) =>
        block.includes(`--step=${step}`),
      );
      expect(routes, `${workflow} ${step}`).toHaveLength(sites);
      for (const { route } of routes) expectWaitRoute(route, `${workflow} ${step}`, body);
    }
    const all = canonicalFiles().filter(({ rel }) => rel.startsWith(".bkit/core/workflows/"));
    expect(all.flatMap(({ body }) => commandRoutes(body, /\btests run\b/))).toHaveLength(
      PROBES.reduce((total, probe) => total + probe.sites, 0),
    );
  });

  it("bkit-local-gate-audit (#437) every tests red and tests green call site routes exit 81 to a re-run of its block", () => {
    const all = canonicalFiles().filter(({ rel }) => rel.startsWith(".bkit/core/workflows/"));
    const sites = all.flatMap(({ rel, body }) =>
      commandRoutes(body, /\btests (?:red|green)\b/).map((r) => ({ rel, body, ...r })),
    );
    expect(sites).toHaveLength(5);
    for (const { rel, body, block, route } of sites) {
      const cmd = block
        .trim()
        .split("\n")
        .find((line) => /\btests (?:red|green)\b/.test(line));
      expectExit81Route(route, `${rel}: ${cmd}`, body);
    }
  });

  it("every branches push call site routes exit 81 to a re-run of its block", () => {
    const pushProbes = [
      { workflow: "bkit-design.md", sites: 0 },
      { workflow: "bkit-plan.md", sites: 0 },
      { workflow: "bkit-build.md", sites: 2 },
      { workflow: "bkit-debug.md", sites: 5 },
      { workflow: "bkit-ship.md", sites: 6 },
    ];
    for (const { workflow, sites } of pushProbes) {
      const body = fs.readFileSync(path.join(WORKFLOWS_DIR, workflow), "utf-8");
      const routes = commandRoutes(body, /\bbranches push\b/);
      expect(routes, workflow).toHaveLength(sites);
      for (const { block, route } of routes) {
        expectWaitRoute(
          route,
          `${workflow}: ${block
            .trim()
            .split("\n")
            .find((line) => line.includes("branches push"))}`,
          body,
        );
        expect(block, `${workflow}: chained push preserves exit 81`).not.toMatch(
          /branches push[^\n]*\|\|\s*exit\s+1\b/,
        );
      }
    }
    const all = canonicalFiles().filter(({ rel }) => rel.startsWith(".bkit/core/workflows/"));
    expect(all.flatMap(({ body }) => commandRoutes(body, /\bbranches push\b/))).toHaveLength(
      pushProbes.reduce((total, probe) => total + probe.sites, 0),
    );
  });

  it("a tests run command a workflow hands a subagent in Context is re-run on exit 81 by that subagent's prompt", () => {
    const contexts = canonicalFiles()
      .filter(({ rel }) => rel.startsWith(".bkit/core/workflows/"))
      .flatMap(({ rel, body }) =>
        [...body.matchAll(/^\s*Context:.*(?:\btests run\b|\{GATE_COMMAND\}).*$/gm)].map(
          (match) => ({
            rel,
            body,
            match,
          }),
        ),
      );
    expect(contexts.length).toBeGreaterThan(0);
    for (const { rel, body, match } of contexts) {
      const step = body
        .slice(0, match.index)
        .split(/\n(?=\d+\. )/)
        .at(-1)!;
      const agent = [...step.matchAll(/Invoke `@([^`]+)`/g)].at(-1)?.[1];
      expect(agent, rel).toBeDefined();
      const prompt = fs.readFileSync(path.join(PROMPTS_DIR, `${agent}.md`), "utf-8");
      const gateStep = prompt
        .split(/\n(?=\d+\. )/)
        .find((part) => part.includes("Context names a group gate"));
      expect(gateStep, `${agent}: group gate step`).toBeDefined();
      const retry = gateStep
        ?.split("\n")
        .find((line) => /group gate.*exit(?:s)?\s+`?81\b/i.test(line));
      expect(retry, `${agent}: group gate's own retry`).toBeDefined();
      expect(retry).toMatch(/run (?:the same |that |the )?command again|re-run/i);
    }
  });

  /** The ```bash blocks of a workflow that call `bkit tests run`. */
  const testBlocks = (body: string) =>
    [...body.matchAll(/```bash\n([\s\S]*?)```/g)]
      .map((m) => m[1]!)
      .filter((b) => /\btests run\b/.test(b));

  /** The candidate gates a block passes: either inline on the `tests run` line or via `set -- --gate=...`. */
  const gatesPassed = (block: string): string[] => {
    const line = block.split("\n").find((l) => l.includes("--gate=bkit:gate"));
    return [...(line ?? "").matchAll(/--gate=(\S+)/g)].map((m) => m[1]!);
  };

  /** A block's lines and the index of the `tests run` call within them. */
  const callPosition = (block: string) => {
    const lines = block.trimEnd().split("\n");
    return { lines, at: lines.findIndex((l) => /\btests run\b/.test(l)) };
  };

  it("every `tests run` call site of a workflow is probed", () => {
    for (const workflow of new Set(PROBES.map((p) => p.workflow))) {
      const body = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/workflows", workflow), "utf-8");
      const probed = PROBES.filter((p) => p.workflow === workflow).reduce((n, p) => n + p.sites, 0);
      expect(testBlocks(body), workflow).toHaveLength(probed);
    }
  });

  for (const { workflow, step, gates, stopsAt, sites } of PROBES) {
    describe(`${workflow} ${step || "tests run"} runs the deepest declared gate (through ${stopsAt})`, () => {
      const body = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/workflows", workflow), "utf-8");
      const blocks = testBlocks(body).filter((b) => b.includes(`--step=${step}`));

      it(`passes every candidate, in descending depth, at each of its ${sites} call site(s)`, () => {
        expect(blocks).toHaveLength(sites);
        for (const block of blocks.filter((b) => !b.includes("{GATE_FLAGS}")))
          expect(gatesPassed(block)).toEqual([...gates]);
      });

      // Debug passes the list `status route --prompt-file` printed as `gates`.
      it.runIf(blocks.some((b) => b.includes("{GATE_FLAGS}")))(
        "routes the engine's gate list where a block passes {GATE_FLAGS}",
        () => {
          expect(body).toContain("`gates` as `GATES`");
          expect(debugStart([], "", 2).gates).toEqual([...gates]);
        },
      );

      it("falls back to a gate install actually seeds, so the chain terminates", () => {
        expect(Object.keys(BKIT_GATE_SCRIPTS)).toContain(gates[gates.length - 1]);
      });

      it("never swallows a could-not-run exit, so an undeclared gate fails loud", () => {
        // `tests run` exits 3 when no candidate is declared and 4 when the gate
        // could not run (commands/workflow/tests.test.ts). Only 0 (PASS) and
        // 1 (FAIL) are verdicts; every other code must leave the block.
        for (const block of blocks) {
          const { lines, at } = callPosition(block);
          expect(lines[at]).not.toMatch(/\|\|\s*(true|:|echo)\b/);
        }
        // A call that is the block's last line has its exit AS the block's exit.
        const continuing = blocks
          .map(callPosition)
          .filter(({ lines, at }) => at !== lines.length - 1);
        for (const { lines, at } of continuing) {
          const rest = lines.slice(at).join("\n");
          const captured = /\b(\w+)=\$\?/.exec(rest)?.[1];
          expect(captured, "the exit code is captured right after the call").toBeDefined();
          expect(rest).toMatch(new RegExp(`exit "\\$${captured}"`));
        }
      });
    });
  }

  it("only debug reaches the live tier, and only its deepest gate carries the `live` word", () => {
    // bkit-debug.md greps the recorded scope for the WORD `live` to decide
    // testsLiveSkipped. `:` and `-` are not word characters, so `…-e2e-live`
    // matches and `…-e2e` does not — assert both halves, and that build's
    // candidates never reach live at all.
    const [deepest, ...rest] = BKIT_DEBUG_GATES;
    expect(/\blive\b/.test(deepest)).toBe(true);
    for (const g of rest) expect(/\blive\b/.test(g)).toBe(false);
    for (const g of [...BKIT_BUILD_GATES, ...BKIT_GROUP_GATES])
      expect(/\blive\b/.test(g)).toBe(false);
  });

  it("the seeded gates chain only scripts that exist here or are themselves gates", () => {
    // This repo IS a consumer of these defaults: every script a default chains is
    // declared here.
    const declared = declaredScripts();
    // Mirrors PNPM_NOT_A_SCRIPT in install/modules/core.ts: pnpm's own subcommands and
    // node_modules binaries pnpm resolves directly are not package.json scripts.
    const subcommands = new Set([
      "install",
      "run",
      "exec",
      "dlx",
      "audit",
      "outdated",
      "lint-staged",
    ]);
    expect(unresolvedGateCalls(declared, subcommands)).toEqual([]);
  });
});

/** The command a Context line hands its agent under `name`; empty when it names none. */
/** The gate command `loops next` hands Step 9's remediate agent after a red gate, quotes removed. */
async function engineGateCommand(
  loop: "verify" | "holistic",
  beforeNext?: (f: ReturnType<typeof loopFixture>) => void,
): Promise<{ command: string; fixture: ReturnType<typeof loopFixture> }> {
  const f = loopFixture();
  try {
    f.check(loop, "FAIL");
    f.gate(loop, "FAIL");
    beforeNext?.(f);
    const result = await f.next(loop);
    expect(result.code, result.err).toBe(0);
    return { command: String(result.json.gateCommand).replaceAll("'", ""), fixture: f };
  } finally {
    f.cleanup();
  }
}

describe("diff and test base", () => {
  it("build workflow names origin/dev only on the migration scan", () => {
    const build = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf-8");
    const verify = fs.readFileSync(path.join(PROMPTS_DIR, "bkit-build-plan-verify.md"), "utf-8");
    // Only the migration scan names origin/dev: it measures everything the push publishes.
    const named = build.split("\n").filter((l) => l.includes("--base=origin/dev"));
    expect(named.length).toBe(1);
    expect(named[0]).toContain("branches scan-diff --base=origin/dev --paths=");
    expect(verify).not.toContain("origin/dev");
  });
});

describe("holistic gate scope", () => {
  const FROM = "--since-pass-of=build-holistic-gate,build-holistic-gate-fix";
  const BASE = "--changed-since=feature-base";
  const build = () => fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf-8");
  const prompt = (name: string) => fs.readFileSync(path.join(PROMPTS_DIR, `${name}.md`), "utf-8");
  /** Step 10's text, from its heading to the next step's. */
  const step10 = (body: string) => {
    const start = body.indexOf("## 🧠 Step 10 — Plan Verify Holistic");
    return body.slice(start, body.indexOf("## 🧠 Step 11", start));
  };
  /** The prompt's numbered step that names `text`. */
  const promptStep = (body: string, text: string) =>
    body.split(/\n(?=\d+\. )/).find((part) => part.includes(text)) ?? "";

  it("Step 10 runs the holistic gate from the newest passing holistic run on every round", () => {
    const text = step10(build());
    const blocks = commandRoutes(text, /\btests run\b/).filter(({ block }) =>
      block.includes("--step=build-holistic-gate "),
    );
    expect(blocks).toHaveLength(1);
    const { block } = blocks[0]!;
    expect(block).toContain("--gate=bkit:gate:static-unit");
    expect(block).toContain(BASE);
    expect(block).toContain(FROM);
    expect(block).toContain("--attempt={HOLISTIC_ATTEMPT}");
    // Every round runs it: after the verify is recorded, before any route leaves the step.
    const at = text.indexOf(block);
    expect(at).toBeGreaterThan(text.indexOf("--step=build-plan-verify-holistic "));
    expect(text.slice(0, at)).not.toMatch(/→ Step 11|→ sub-step \d+/);
    expect(at).toBeLessThan(text.indexOf("loops next"));
  });

  it("the Holistic gate command writes a build-holistic-gate fix row from the same passing runs", async () => {
    const line = build()
      .split("\n")
      .find((l) => /Context:.*`Holistic gate`/.test(l));
    expect(line, "no Context line names a Holistic gate").toBeDefined();
    expect(line).toContain("supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate`");
    const { command, fixture } = await engineGateCommand("holistic");
    expect(command).toContain("/opt/test/bkit tests run --gate=bkit:gate:static-unit");
    expect(command).toContain(BASE);
    expect(command).toContain(FROM);
    expect(command).toContain(`--log=${path.join(fixture.logs, "build-holistic-gate-1-fix.log")}`);
    expect(command).toContain(
      `--workflow=build --step=build-holistic-gate-fix --attempt=1 --file=${fixture.file}`,
    );
  });

  it("holistic verify runs no tests and takes no Test base", () => {
    const verify = prompt("bkit-build-plan-verify");
    expect(verify).not.toContain("tests changed");
    expect(verify).not.toContain("Test base");
    expect(step10(build())).not.toContain("Test base");
  });

  it("holistic remediate runs the Holistic gate command until it exits 0", () => {
    const body = prompt("bkit-build-plan-gaps-remediate");
    const step = promptStep(body, "Context names a group gate");
    expect(step).toMatch(/Context names a group gate or a holistic gate[^\n]*until it exits 0/);
    // In holistic mode each failure in the gate's log is a gap of the round.
    const read = promptStep(body, "Context `Mode` = `Holistic`");
    expect(read).toMatch(/holistic gate log[^\n]*Each failure in [^\n]* is one gap/);
  });

  it("the holistic remediate gate re-runs on exit 81", () => {
    const step = promptStep(prompt("bkit-build-plan-gaps-remediate"), "Context names a group gate");
    const retry = step.split("\n").find((l) => /holistic gate.*exit(?:s)?\s+`?81\b/i.test(l));
    expect(retry, "no holistic gate exit 81 line").toBeDefined();
    expect(retry).toMatch(/run the same command again/);
  });
});

describe("group gate scope", () => {
  const SINCE = "--changed-since={GROUP_BASE}";
  const DERIVE = "status route --step=build-group-start --group=";
  const build = () => fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf-8");
  /** The numbered sub-step that holds `index`: from its own line to `index`. */
  const subStepBefore = (body: string, index: number): string => {
    const starts = [...body.slice(0, index).matchAll(/\n\d+\. /g)];
    return body.slice(starts.at(-1)!.index, index);
  };
  const gateBlock = (body: string) => {
    const block = commandRoutes(body, /\btests run\b/).find(({ block: b }) =>
      b.includes("--step=build-group-gate-"),
    )!.block;
    return { block, at: body.indexOf(block) };
  };
  const gateContext = (body: string) => {
    const line = body.split("\n").find((l) => /Context:.*`Group gate`/.test(l))!;
    return { line, at: body.indexOf(line) };
  };

  it("group gate runs the changed-files scope from GROUP_BASE", () => {
    const { block } = gateBlock(build());
    expect(block).toContain("--gate=bkit:gate:static-unit");
    expect(block).toContain(SINCE);
  });

  it("the remediate group gate runs the changed-files scope from GROUP_BASE", async () => {
    const { line } = gateContext(build());
    expect(line).toContain("supply `{GATE_COMMAND}` as `Group gate`");
    const { command, fixture } = await engineGateCommand("verify");
    expect(command).toContain("tests run --gate=bkit:gate:static-unit");
    expect(command).toContain(`--changed-since=${fixture.sha}`);
  });

  it("Step 8's group gate tests from the newest passing run of the gate or its fix run", () => {
    const { block } = gateBlock(build());
    expect(block).toContain(
      "--since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix",
    );
    // A group with no passing run yet still tests from its start commit.
    expect(block).toContain(SINCE);
    expect(block).toContain("--step=build-group-gate-{GROUP} ");
  });

  it("the remediate Group gate command writes a build-group-gate fix row from the same passing runs", async () => {
    const { line } = gateContext(build());
    expect(line).toContain("supply `{GATE_COMMAND}` as `Group gate`");
    const { command, fixture } = await engineGateCommand("verify");
    expect(command).toContain("--since-pass-of=build-group-gate-1,build-group-gate-1-fix");
    expect(command).toContain(`--changed-since=${fixture.sha}`);
    expect(command).toContain(
      `--workflow=build --step=build-group-gate-1-fix --attempt=1 --file=${fixture.file}`,
    );
  });

  it("both group-gate sites re-derive GROUP_BASE before the changed-since gate", async () => {
    const body = build();
    const run = gateBlock(body);
    const before = subStepBefore(body, run.at + run.block.length);
    expect(before.indexOf(DERIVE), "the Step 8 gate sub-step").toBeGreaterThanOrEqual(0);
    expect(before.indexOf(DERIVE)).toBeLessThan(before.indexOf(SINCE));
    // Step 9's gate command comes from `loops next`, which reads the group-start row on every call.
    expect(gateContext(body).line).toContain("supply `{GATE_COMMAND}` as `Group gate`");
    let moved = "";
    const { command, fixture } = await engineGateCommand("verify", (f) => {
      f.git("commit", "--allow-empty", "-qm", "later commit");
      moved = f.git("rev-parse", "HEAD");
      f.rows.find((row) => row.step === "build-group-start")!.parentSha = moved;
      f.save();
    });
    expect(command).toContain(`--changed-since=${moved}`);
    expect(command).not.toContain(`--changed-since=${fixture.sha}`);
  });
});

describe("debug soak gate scope", () => {
  it("soak runs the changed-files gate", () => {
    const body = fs.readFileSync(path.join(PROMPTS_DIR, "bkit-debug-failure-soak.md"), "utf-8");
    expect(body).toContain("bkit tests changed --fallback=bkit:gate:static-unit");
    expect(body).not.toContain("pnpm bkit:gate:static-unit");
    const step = body.split(/\n(?=\d+\. )/).find((part) => part.includes("tests changed"))!;
    expect(step).toMatch(/exit(?:s)?\s+`?81\b/i);
  });
});
