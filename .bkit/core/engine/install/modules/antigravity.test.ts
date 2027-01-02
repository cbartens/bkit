// install/modules/antigravity.test.ts — the Antigravity host module: the workspace plugin
// (`.agents/plugins/bkit/`) — plugin.json, prompts, skills and hooks.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  ANTIGRAVITY_AGENTS_DIR,
  ANTIGRAVITY_HOOKS_DIR,
  ANTIGRAVITY_OLD_HOOKS_FILE,
  ANTIGRAVITY_PLUGIN_DIR,
  ANTIGRAVITY_SKILLS_DIR,
  applyAntigravityWorkflowSkill,
  renderAntigravityAgentsSkills,
  runAntigravityModule,
} from "./antigravity";
import {
  applyModelOverrides,
  buildAntigravityModelLookup,
  parseEffortMap,
} from "../../render/models";
import { getBkitDocsRoot } from "../../shared/package-roots";
import { DEFAULT_ISSUE_TRACKER } from "../manifest";
import { ANTIGRAVITY_HOOKS_FILE } from "../hosts";
import { stampManagedVersion } from "../version-file";
import { applyCodexSkill } from "./codex";
import type { ModuleContext } from "./index";

const promptsMd = path.join(getBkitDocsRoot(), "prompts.md");

let originalCwd: string;
let tmpDir: string;

beforeEach(() => {
  originalCwd = process.cwd();
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-antigravity-"));
  process.chdir(tmpDir);
});

afterEach(() => {
  process.chdir(originalCwd);
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

function makeCtx(overrides: Partial<ModuleContext> = {}): ModuleContext {
  return {
    dryRun: false,
    tokens: { DEFAULT_BRANCH: "main", PROJECT_NAME: "p", REPO_SLUG: "o/r" },
    modelLookup: new Map(),
    opencodeModelLookup: new Map(),
    antigravityModelLookup: buildAntigravityModelLookup(promptsMd),
    effortMap: parseEffortMap(promptsMd),
    advisories: [],
    ws: { writes: [] },
    logPrefix: "[test]",
    postDispatch: [],
    issueTracker: DEFAULT_ISSUE_TRACKER,
    version: "9.9.9",
    ...overrides,
  };
}

describe("applyAntigravityWorkflowSkill", () => {
  it("resolves tracker blocks then emits name + description frontmatter", () => {
    const wf = '---\ndescription: "Ship Feature"\n---\n\n# Ship\n\nBody.\n';
    const out = applyAntigravityWorkflowSkill(wf, "bkit-ship", DEFAULT_ISSUE_TRACKER);
    expect(out).toMatch(/^---\nname: bkit-ship\n/);
    expect(out).toContain('description: "Ship Feature (Antigravity)"');
    expect(out).toContain("# Ship");
  });

  it("tags Antigravity and Codex workflow skills distinctly and redirects Antigravity from Codex skills", () => {
    const wf =
      '---\ndescription: "Build Feature — Autonomous implementation"\n---\n\n# Build\n\nBody.\n';
    const agyOut = applyAntigravityWorkflowSkill(wf, "bkit-build", DEFAULT_ISSUE_TRACKER);
    const codexOut = applyCodexSkill(wf, "bkit-build", DEFAULT_ISSUE_TRACKER);

    expect(agyOut).toContain(
      'description: "Build Feature — Autonomous implementation (Antigravity)"',
    );
    expect(codexOut).toContain('description: "Build Feature — Autonomous implementation (Codex)"');

    expect(
      applyAntigravityWorkflowSkill(
        '---\ndescription: "Build Feature (Antigravity)"\n---\n\n# Build\n',
        "bkit-build",
        DEFAULT_ISSUE_TRACKER,
      ),
    ).toContain('description: "Build Feature (Antigravity)"');
    expect(
      applyCodexSkill(
        '---\ndescription: "Build Feature (Codex)"\n---\n\n# Build\n',
        "bkit-build",
        DEFAULT_ISSUE_TRACKER,
      ),
    ).toContain('description: "Build Feature (Codex)"');
    expect(applyCodexSkill("# Bare\n", "bkit-auto", DEFAULT_ISSUE_TRACKER)).toMatch(
      /^description: "?bkit bkit-auto workflow \(Codex\)"?$/m,
    );

    const stamped = stampManagedVersion(codexOut, "9.9.9");
    const parts = stamped.split(/<!-- bkit:managed v9\.9\.9[^\n]*-->\n\n/);
    expect(parts).toHaveLength(2);
    const afterMarker = parts[1];
    const firstBodyLine = afterMarker.split("\n")[0];
    expect(firstBodyLine).toMatch(/Antigravity/i);
    expect(firstBodyLine).toContain(".agents/plugins/bkit/skills/bkit-build/SKILL.md");
    expect(afterMarker.indexOf(".agents/plugins/bkit/skills/bkit-build/SKILL.md")).toBeLessThan(
      afterMarker.indexOf("# Build"),
    );
    expect(codexOut).not.toContain("`view_file`");
    expect(codexOut).not.toContain("spawn_agent");
    expect(codexOut).not.toContain("**Subagent spawns:**");
  });

  it("deduplicates the Antigravity redirect and strips repeated CRLF blank lines in applyCodexSkill", () => {
    const autoRedirect =
      "> **Antigravity host:** This file is the Codex CLI skill (`.agents/skills/bkit-auto/SKILL.md`). In Google Antigravity, read and follow `.agents/plugins/bkit/skills/bkit-auto/SKILL.md` instead.";
    const buildRedirect =
      "> **Antigravity host:** This file is the Codex CLI skill (`.agents/skills/bkit-build/SKILL.md`). In Google Antigravity, read and follow `.agents/plugins/bkit/skills/bkit-build/SKILL.md` instead.";

    const bareFresh = applyCodexSkill("\r\n\r\n\r\n# Bare\r\n", "bkit-auto", DEFAULT_ISSUE_TRACKER);
    expect(bareFresh.match(/> \*\*Antigravity host:\*\*/g)).toHaveLength(1);
    expect(bareFresh).toContain(`---\n\n${autoRedirect}\n\n# Bare\r\n`);
    expect(bareFresh).not.toContain(`${autoRedirect}\n\n\r\n`);

    const bareGuarded = applyCodexSkill(
      `\r\n\r\n${autoRedirect}\r\n\r\n# Bare\r\n`,
      "bkit-auto",
      DEFAULT_ISSUE_TRACKER,
    );
    expect(bareGuarded.match(/> \*\*Antigravity host:\*\*/g)).toHaveLength(1);
    expect(bareGuarded).toContain(`---\n\n${autoRedirect}\r\n\r\n# Bare\r\n`);
    expect(bareGuarded).not.toContain("---\n\n\r\n");

    const fmFresh = applyCodexSkill(
      '---\r\ndescription: "Build Feature"\r\n---\r\n\r\n\r\n# Build\r\n',
      "bkit-build",
      DEFAULT_ISSUE_TRACKER,
    );
    expect(fmFresh.match(/> \*\*Antigravity host:\*\*/g)).toHaveLength(1);
    expect(fmFresh).toContain(`---\n\n${buildRedirect}\n\n# Build\r\n`);
    expect(fmFresh).not.toContain(`${buildRedirect}\n\n\r\n`);

    const fmGuarded = applyCodexSkill(
      `---\r\nname: bkit-build\r\ndescription: "Build Feature (Codex)"\r\n---\r\n\r\n\r\n${buildRedirect}\r\n\r\n# Build\r\n`,
      "bkit-build",
      DEFAULT_ISSUE_TRACKER,
    );
    expect(fmGuarded.match(/> \*\*Antigravity host:\*\*/g)).toHaveLength(1);
    expect(fmGuarded).toContain(`---\n\n${buildRedirect}\r\n\r\n# Build\r\n`);
    expect(fmGuarded).not.toContain("---\n\n\r\n");

    const lfGuarded = applyCodexSkill(
      `---\nname: bkit-build\ndescription: "Build Feature (Codex)"\n---\n\n\n${buildRedirect}\n\n# Build\n`,
      "bkit-build",
      DEFAULT_ISSUE_TRACKER,
    );
    expect(lfGuarded.match(/> \*\*Antigravity host:\*\*/g)).toHaveLength(1);
    expect(lfGuarded).toContain(`---\n\n${buildRedirect}\n\n# Build\n`);
  });
});

describe("renderAntigravityAgentsSkills", () => {
  it("writes plugin prompts + workflow skills, and stamps the managed version", () => {
    const ctx = makeCtx();
    renderAntigravityAgentsSkills(ctx);

    // Subagent prompt mirror inside the plugin: shipped Google defaults pin neon with each role's effort.
    const prompt = path.join(tmpDir, ANTIGRAVITY_AGENTS_DIR, "bkit-build-plan-tasks.md");
    expect(fs.existsSync(prompt)).toBe(true);
    const promptBody = fs.readFileSync(prompt, "utf-8");
    expect(promptBody).toContain("name: bkit-build-plan-tasks");
    expect(promptBody).toMatch(/^model: gemini-4-neon$/m);
    expect(promptBody).toMatch(/^effort: medium$/m);
    expect(promptBody).toContain("- view_file");
    expect(promptBody).toContain("bkit:managed v9.9.9");

    const judgePrompt = path.join(tmpDir, ANTIGRAVITY_AGENTS_DIR, "bkit-design-review-1.md");
    expect(fs.existsSync(judgePrompt)).toBe(true);
    const judgeBody = fs.readFileSync(judgePrompt, "utf-8");
    expect(judgeBody).toMatch(/^model: gemini-4-neon$/m);
    expect(judgeBody).toMatch(/^effort: xhigh$/m);

    // Workflow skill inside the plugin.
    const skill = path.join(tmpDir, ANTIGRAVITY_SKILLS_DIR, "bkit-build", "SKILL.md");
    expect(fs.existsSync(skill)).toBe(true);
    const skillBody = fs.readFileSync(skill, "utf-8");
    expect(skillBody).toMatch(/^---\nname: bkit-build\n/);
    // Subagent references resolve to the PLUGIN's agents/ dir via the Subagent spawns route, never `.agents/prompts/`.
    expect(skillBody).toContain(".agents/plugins/bkit/agents/");
    expect(skillBody).not.toContain(".agents/prompts/");
    expect(skillBody).toContain("`invoke_subagent` / `swarm` route (per **Subagent spawns**)");
    expect(skillBody).toContain("- **Subagent spawns:**");
    expect(skillBody).toContain("- **Shell cwd:**");
    expect(skillBody).not.toContain("cwd persists across subsequent Bash calls");

    // bkit-auto has no Agent tool calls, so it gets no Subagent spawns protocol and routes via Skill rewrite.
    const autoSkill = path.join(tmpDir, ANTIGRAVITY_SKILLS_DIR, "bkit-auto", "SKILL.md");
    const autoBody = fs.readFileSync(autoSkill, "utf-8");
    expect(autoBody).not.toContain("- **Subagent spawns:**");
    expect(autoBody).toContain("`.agents/plugins/bkit/skills/<name>/SKILL.md`");

    expect(ctx.ws.writes.length).toBeGreaterThan(0);
  });

  it("gives every installed skill the CLI would cut a read-in-full line, and no other", () => {
    renderAntigravityAgentsSkills(makeCtx());
    const skillsDir = path.join(tmpDir, ANTIGRAVITY_SKILLS_DIR);
    const skills = fs.readdirSync(skillsDir).map((name) => {
      const text = fs.readFileSync(path.join(skillsDir, name, "SKILL.md"), "utf-8");
      const body = text.replace(/^---\n[\s\S]*?\n---\n/, "");
      const lastGate = [...body.matchAll(/^### (🔒 Gate \d+ — .+)$/gm)].at(-1)?.[1];
      return { name, body, lastGate, line: body.match(/^\*\*Whole prompt:\*\* .*$/m)?.[0] };
    });
    const cut = skills.filter(({ body }) => Buffer.byteLength(body) > 24_000);

    expect(cut.map(({ name }) => name)).toContain("bkit-build");
    expect(skills.filter(({ line }) => line !== undefined)).toEqual(cut);
    for (const { name, body, lastGate, line } of cut) {
      expect(line, name).toContain(`\`${ANTIGRAVITY_SKILLS_DIR}/${name}/SKILL.md\``);
      expect(line, name).toContain(`The last section is § ${lastGate}.`);
      expect(body.indexOf("**Whole prompt:**"), name).toBeLessThan(body.indexOf("\n# "));
    }
  });

  it("never writes Codex's `.agents/skills/`", () => {
    renderAntigravityAgentsSkills(makeCtx());
    expect(fs.existsSync(path.join(tmpDir, ".agents", "skills"))).toBe(false);
  });

  it("is idempotent — a second render writes nothing", () => {
    renderAntigravityAgentsSkills(makeCtx());
    const second = makeCtx();
    renderAntigravityAgentsSkills(second);
    expect(second.ws.writes.length).toBe(0);
  });

  it("shipped Google role defaults render Neon while an explicit Carbon override affects only its role", () => {
    const readRendered = (name: string) =>
      fs.readFileSync(path.join(tmpDir, ANTIGRAVITY_AGENTS_DIR, `${name}.md`), "utf-8");

    // Shipped defaults: every role renders Neon with its declared effort (no Carbon high-cap).
    renderAntigravityAgentsSkills(makeCtx());

    const defaultTasks = readRendered("bkit-build-plan-tasks");
    expect(defaultTasks).toMatch(/^model: gemini-4-neon$/m);
    expect(defaultTasks).toMatch(/^effort: medium$/m);

    const defaultGenerate = readRendered("bkit-design-generate");
    expect(defaultGenerate).toMatch(/^model: gemini-4-neon$/m);
    expect(defaultGenerate).toMatch(/^effort: high$/m);

    const defaultReview2 = readRendered("bkit-design-review-2");
    expect(defaultReview2).toMatch(/^model: gemini-4-neon$/m);
    expect(defaultReview2).toMatch(/^effort: xhigh$/m);

    const defaultReview1 = readRendered("bkit-design-review-1");
    expect(defaultReview1).toMatch(/^model: gemini-4-neon$/m);
    expect(defaultReview1).toMatch(/^effort: xhigh$/m);

    // Explicit `google` Carbon override affects only the named role and respects Carbon's high cap.
    const consumerPromptsMd = path.join(tmpDir, ".bkit", "prompts.md");
    fs.mkdirSync(path.dirname(consumerPromptsMd), { recursive: true });
    fs.writeFileSync(
      consumerPromptsMd,
      [
        "<!-- bkit:start -->",
        "managed",
        "<!-- bkit:end -->",
        "",
        "## Model Overrides",
        "",
        "| Prompt | Provider | Model |",
        "| --- | --- | --- |",
        "| bkit-design-review-2 | google | gemini-4-carbon |",
        "",
      ].join("\n"),
    );

    const overriddenLookup = buildAntigravityModelLookup(promptsMd);
    applyModelOverrides(overriddenLookup, "google", consumerPromptsMd);
    renderAntigravityAgentsSkills(makeCtx({ antigravityModelLookup: overriddenLookup }));

    const overriddenReview2 = readRendered("bkit-design-review-2");
    expect(overriddenReview2).toMatch(/^model: gemini-4-carbon$/m);
    expect(overriddenReview2).toMatch(/^effort: high$/m);

    const untouchedTasks = readRendered("bkit-build-plan-tasks");
    expect(untouchedTasks).toMatch(/^model: gemini-4-neon$/m);
    expect(untouchedTasks).toMatch(/^effort: medium$/m);

    const untouchedGenerate = readRendered("bkit-design-generate");
    expect(untouchedGenerate).toMatch(/^model: gemini-4-neon$/m);
    expect(untouchedGenerate).toMatch(/^effort: high$/m);

    const untouchedReview1 = readRendered("bkit-design-review-1");
    expect(untouchedReview1).toMatch(/^model: gemini-4-neon$/m);
    expect(untouchedReview1).toMatch(/^effort: xhigh$/m);
  });
});

describe("runAntigravityModule — hook registration", () => {
  type Handler = { type: string; command: string; statusMessage?: string };
  type Group = { matcher?: string; hooks: Handler[] };
  type Events = { SessionStart?: Handler[]; PreToolUse?: Group[]; Stop?: Handler[] };

  const OWN: Handler = { type: "command", command: "node scripts/consumer-audit.cjs" };
  const oldCommand = (file: string): string =>
    `f=hooks/${file}; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true`;
  const oldHandler = (file: string): Handler => ({ type: "command", command: oldCommand(file) });
  /** The registration an earlier release wrote into the plugin's hooks.json. */
  const oldEvents = (): Required<Pick<Events, "SessionStart" | "PreToolUse">> => ({
    SessionStart: [oldHandler("bkit-rules.cjs")],
    PreToolUse: [
      { matcher: "write_to_file|edit_file", hooks: [oldHandler("bkit-gateguard.cjs")] },
      { matcher: "run_command", hooks: [oldHandler("bkit-guardrails.cjs")] },
      { matcher: "run_command", hooks: [oldHandler("bkit-readguard.cjs")] },
    ],
  });

  const write = (rel: string, content: string): void => {
    fs.mkdirSync(path.dirname(path.join(tmpDir, rel)), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, rel), content, "utf-8");
  };
  const writeJson = (rel: string, doc: unknown): void =>
    write(rel, JSON.stringify(doc, null, 2) + "\n");
  const read = (rel: string): string => fs.readFileSync(path.join(tmpDir, rel), "utf-8");
  const readJson = (rel: string): Record<string, Events> =>
    JSON.parse(read(rel)) as Record<string, Events>;
  const exists = (rel: string): boolean => fs.existsSync(path.join(tmpDir, rel));
  const run = (overrides: Partial<ModuleContext> = {}): string[] => {
    const ctx = makeCtx(overrides);
    runAntigravityModule(ctx);
    return ctx.ws.writes.map((w) => w.path);
  };

  it("registers the four hooks under the bkit key of the workspace hooks.json", () => {
    run();
    const doc = readJson(ANTIGRAVITY_HOOKS_FILE);
    expect(Object.keys(doc)).toEqual(["bkit"]);
    const { SessionStart, PreToolUse } = doc.bkit!;
    expect(SessionStart!.map((h) => h.statusMessage)).toEqual(["bkit rules"]);
    expect(SessionStart![0]!.command).toContain("bkit-rules.cjs");
    expect(PreToolUse!.map((g) => [g.matcher, g.hooks.map((h) => h.statusMessage)])).toEqual([
      [
        "write_to_file|replace_file_content|multi_replace_file_content|write_file|edit_file",
        ["bkit GateGuard"],
      ],
      ["view_file|read_file|run_command", ["bkit guardrails"]],
      ["view_file|read_file|run_command", ["bkit ReadGuard"]],
    ]);
  });

  it("keeps the project's own named hooks and writes nothing on a second run", () => {
    const own = { enabled: false, PreToolUse: [{ matcher: "*", hooks: [OWN] }], Stop: [OWN] };
    writeJson(ANTIGRAVITY_HOOKS_FILE, { mine: own });
    expect(run()).toContain(ANTIGRAVITY_HOOKS_FILE);
    const doc = readJson(ANTIGRAVITY_HOOKS_FILE);
    expect(doc.mine).toEqual(own);
    expect(JSON.stringify(doc.bkit)).toContain("bkit-guardrails.cjs");

    const after = read(ANTIGRAVITY_HOOKS_FILE);
    expect(run()).toEqual([]);
    expect(read(ANTIGRAVITY_HOOKS_FILE)).toBe(after);
  });

  it("deletes the plugin hooks.json that holds only bkit's entries, in the same run", () => {
    writeJson(ANTIGRAVITY_OLD_HOOKS_FILE, { hooks: oldEvents() });
    const writes = run();
    expect(writes).toEqual(
      expect.arrayContaining([ANTIGRAVITY_HOOKS_FILE, ANTIGRAVITY_OLD_HOOKS_FILE]),
    );
    expect(exists(ANTIGRAVITY_HOOKS_FILE)).toBe(true);
    expect(exists(ANTIGRAVITY_OLD_HOOKS_FILE)).toBe(false);
    expect(run()).toEqual([]);
  });

  it("keeps every hook of the project's own in the plugin hooks.json and drops only bkit's", () => {
    const events = oldEvents();
    events.PreToolUse[1]!.hooks.push(OWN);
    events.PreToolUse.push({ matcher: "view_file", hooks: [OWN] });
    const mine = { PreToolUse: [{ matcher: "*", hooks: [OWN] }] };
    writeJson(ANTIGRAVITY_OLD_HOOKS_FILE, { hooks: { ...events, Stop: [OWN] }, mine });
    run();
    expect(readJson(ANTIGRAVITY_OLD_HOOKS_FILE)).toEqual({
      hooks: {
        PreToolUse: [
          { matcher: "run_command", hooks: [OWN] },
          { matcher: "view_file", hooks: [OWN] },
        ],
        Stop: [OWN],
      },
      mine,
    });
    expect(JSON.stringify(readJson(ANTIGRAVITY_HOOKS_FILE))).not.toContain(OWN.command);
    const after = read(ANTIGRAVITY_OLD_HOOKS_FILE);
    expect(run()).toEqual([]);
    expect(read(ANTIGRAVITY_OLD_HOOKS_FILE)).toBe(after);
  });

  it("leaves a plugin hooks.json without a bkit hook byte for byte", () => {
    const own = '{"hooks":{"Stop":[{"type":"command","command":"node bkit-mine.cjs"}]}}';
    write(ANTIGRAVITY_OLD_HOOKS_FILE, own);
    expect(run()).not.toContain(ANTIGRAVITY_OLD_HOOKS_FILE);
    expect(read(ANTIGRAVITY_OLD_HOOKS_FILE)).toBe(own);
  });

  it("a dry run reports both files and writes neither", () => {
    writeJson(ANTIGRAVITY_OLD_HOOKS_FILE, { hooks: oldEvents() });
    const before = read(ANTIGRAVITY_OLD_HOOKS_FILE);
    expect(run({ dryRun: true })).toEqual(
      expect.arrayContaining([ANTIGRAVITY_HOOKS_FILE, ANTIGRAVITY_OLD_HOOKS_FILE]),
    );
    expect(exists(ANTIGRAVITY_HOOKS_FILE)).toBe(false);
    expect(read(ANTIGRAVITY_OLD_HOOKS_FILE)).toBe(before);
  });

  it.each([ANTIGRAVITY_HOOKS_FILE, ANTIGRAVITY_OLD_HOOKS_FILE])(
    "stops on malformed JSON in %s and leaves the file as it is",
    (rel) => {
      write(rel, "{ not json");
      expect(() => run()).toThrow(`${rel} is malformed JSON — fix manually`);
      expect(read(rel)).toBe("{ not json");
    },
  );
});

describe("runAntigravityModule", () => {
  it("writes plugin.json, hooks.json, both hook scripts, and emits the setup advisory", () => {
    const ctx = makeCtx();
    runAntigravityModule(ctx);

    expect(fs.existsSync(path.join(tmpDir, ANTIGRAVITY_PLUGIN_DIR, "plugin.json"))).toBe(true);
    expect(fs.existsSync(path.join(tmpDir, ANTIGRAVITY_HOOKS_FILE))).toBe(true);
    expect(fs.existsSync(path.join(tmpDir, ANTIGRAVITY_OLD_HOOKS_FILE))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, ANTIGRAVITY_HOOKS_DIR, "bkit-gateguard.cjs"))).toBe(
      true,
    );
    expect(fs.existsSync(path.join(tmpDir, ANTIGRAVITY_HOOKS_DIR, "bkit-guardrails.cjs"))).toBe(
      true,
    );
    expect(ctx.advisories.some((a) => a.id === "antigravity-setup")).toBe(true);
  });

  const CLOUD_FILES = ["bkit-cloud.md", ".env.bkit-cloud"].map((name) =>
    path.join(ANTIGRAVITY_PLUGIN_DIR, name),
  );

  it("writes the cloud guide and keys file at 0600, and its own sweeps leave them there", () => {
    const ctx = makeCtx();
    runAntigravityModule(ctx);
    renderAntigravityAgentsSkills(makeCtx());
    for (const rel of CLOUD_FILES) {
      expect(fs.statSync(path.join(tmpDir, rel)).mode & 0o777, rel).toBe(0o600);
      // Untracked: both are this machine's own.
      expect(ctx.ws.writes.map((w) => w.path)).not.toContain(rel);
    }
  });

  it("a dry run writes no secrets", () => {
    runAntigravityModule(makeCtx({ dryRun: true }));
    for (const rel of CLOUD_FILES) expect(fs.existsSync(path.join(tmpDir, rel)), rel).toBe(false);
  });

  it("warns when Codex is also installed (skill-overlap advisory)", () => {
    const ctx = makeCtx({ installedModules: new Set(["core", "codex", "antigravity"]) });
    runAntigravityModule(ctx);
    expect(ctx.advisories.some((a) => a.id === "antigravity-codex-skill-overlap")).toBe(true);
  });

  it("stays silent about the overlap when Codex is absent", () => {
    const ctx = makeCtx({ installedModules: new Set(["core", "antigravity"]) });
    runAntigravityModule(ctx);
    expect(ctx.advisories.some((a) => a.id === "antigravity-codex-skill-overlap")).toBe(false);
  });

  it("antigravity-setup advisory describes SessionStart and hybrid swarm delegation", () => {
    const ctx = makeCtx({ installedModules: new Set(["core", "codex", "antigravity"]) });
    runAntigravityModule(ctx);

    const setup = ctx.advisories.find((a) => a.id === "antigravity-setup");
    expect(setup).toBeDefined();
    const action = setup!.action;

    expect(action).toContain("SessionStart");
    expect(action).toContain("PreToolUse");
    expect(action).toContain("`.agents/hooks.json`");
    expect(`${setup!.detect}\n${action}`).not.toContain("plugins/bkit/hooks.json");
    for (const tool of [
      "write_to_file",
      "replace_file_content",
      "multi_replace_file_content",
      "write_file",
      "edit_file",
      "view_file",
      "read_file",
      "run_command",
    ]) {
      expect(action).toContain(tool);
    }

    expect(action).toContain("invoke_subagent");
    expect(action).toContain('TypeName: "self"');
    expect(action).toContain('Workspace: "inherit"');
    expect(action).toContain('Model: "inherit"');
    expect(action).toContain("swarm");
    expect(action).toContain('action: "add"');
    expect(action).toContain("<model>-<effort>");
    expect(action).toContain('workspace: "inherit"');
    expect(action).toContain("explicit dispatch pin");
    expect(action).toContain("only when the session matches both model and effort");
    expect(action).toContain("leaving the role pending");
    expect(action).toContain("never silently falling back");
  });
});
