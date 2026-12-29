import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { runCommand } from "../lib";
import {
  SKILLS_CLI,
  installedSkills,
  listedIn,
  priorBuildInstalls,
  readSkillsInBuild,
  skillsCommand,
} from "./skills";

it("ignores indented skill paths in historical install references", () => {
  expect([
    ...priorBuildInstalls(
      [
        "## Newly Installed",
        "- `.agents/skills/real-skill/` — `publisher/skills@real-skill`",
        "  - Reference: .agents/skills/not-installed-here/",
        "\t- Reference: .agents/skills/tab-reference/SKILL.md",
      ].join("\n"),
    ),
  ]).toEqual(["real-skill"]);
});

const dirs: string[] = [];
let calls = "";
const savedPath = process.env.PATH;
const savedToolScript = process.env.BKIT_FAKE_TOOL_SCRIPT;

/**
 * The skills CLI, stubbed: records each call, deletes the skill folder like the
 * real `remove` does, and exits with $STUB_EXIT (or fails for $STUB_FAIL's skill).
 */
beforeEach(() => {
  const stub = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-skills-stub-")));
  dirs.push(stub);
  calls = path.join(stub, "calls.log");
  const bin = path.join(stub, SKILLS_CLI[0]!);
  const script = path.join(stub, "response.sh");
  fs.writeFileSync(
    script,
    [
      "#!/bin/sh",
      `echo "$*" >> "${calls}"`,
      '[ -n "$STUB_EXIT" ] && exit "$STUB_EXIT"',
      '[ "$3" = "$STUB_FAIL" ] && { echo "boom" >&2; exit 1; }',
      'rm -rf ".agents/skills/$3"',
      "exit 0",
      "",
    ].join("\n"),
  );
  fs.symlinkSync(path.resolve("tests/fixtures/gh/bin/gh"), bin);
  process.env.BKIT_FAKE_TOOL_SCRIPT = script;
  process.env.PATH = `${stub}${path.delimiter}${savedPath}`;
});
afterEach(() => {
  process.env.PATH = savedPath;
  if (savedToolScript === undefined) delete process.env.BKIT_FAKE_TOOL_SCRIPT;
  else process.env.BKIT_FAKE_TOOL_SCRIPT = savedToolScript;
  delete process.env.STUB_EXIT;
  delete process.env.STUB_FAIL;
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

const called = () =>
  fs.existsSync(calls) ? fs.readFileSync(calls, "utf-8").trim().split("\n") : [];

/** A checkout with skill folders, a lock file, and a registry listing some of them. */
function checkout(opts: {
  folders?: string[];
  lock?: string[] | string;
  registry?: string | null;
}) {
  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-skills-")));
  dirs.push(cwd);
  for (const s of opts.folders ?? [])
    fs.mkdirSync(path.join(cwd, ".agents/skills", s), { recursive: true });
  if (opts.lock !== undefined) {
    const body =
      typeof opts.lock === "string"
        ? opts.lock
        : JSON.stringify({ version: 1, skills: Object.fromEntries(opts.lock.map((k) => [k, {}])) });
    fs.writeFileSync(path.join(cwd, "skills-lock.json"), body);
  }
  if (opts.registry !== null) {
    fs.mkdirSync(path.join(cwd, ".agents"), { recursive: true });
    fs.writeFileSync(path.join(cwd, ".agents/skills.md"), opts.registry ?? "# Skills\n");
  }
  return cwd;
}

async function skillReport(cwd: string, verb: string) {
  const artifact = "docs/plans/202612/logs/1127-example/ship-prune-skills.md";
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(
    [
      "skills",
      verb,
      `--artifact=${artifact}`,
      ...(verb === "recommend" ? ["--fid=1127-example", "--month=202612"] : []),
      "--json",
    ],
    [skillsCommand],
    {
      classicVerbs: new Set(),
      cwd,
      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
    },
  );
  const file = path.join(cwd, artifact);
  return {
    code,
    json: out.length ? JSON.parse(out.join("")) : undefined,
    err: err.join(""),
    text: fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "",
  };
}

function skillLog(cwd: string, fid: string, file: string, text: string) {
  const target = path.join(cwd, "docs/plans/202612/logs", fid, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, text);
}

it("retains dotted skill rows from current install bullets and linked Markdown reads", async () => {
  const cwd = checkout({
    folders: [
      "folder.name",
      "slash.name",
      "linked.name",
      "indented.name",
      "unrelated.name",
      "bare.name",
    ],
  });
  skillLog(
    cwd,
    "1111-earlier",
    "build-install-skills.md",
    [
      "## Newly Installed",
      "Installed `.agents/skills/folder.name/` for the feature.",
      "- `.agents/skills/slash.name/` — `publisher/skills@slash.name`",
      "- `.agents/skills/bare.name` — `publisher/skills@bare.name`",
      "  - Reference: `.agents/skills/indented.name/`",
      "## Other",
      "- `.agents/skills/unrelated.name/` — `publisher/skills@unrelated.name`",
    ].join("\n"),
  );
  skillLog(
    cwd,
    "1127-example",
    "build-plan-tasks-1-log.md",
    "SKILL — read: `.agents/skills/linked.name/references/topic.md`\n",
  );
  skillLog(
    cwd,
    "1127-example",
    "build-plan-verify-1-1.md",
    "SKILL — read: `.agents/skills/unrelated.name/SKILL.md`\n",
  );
  skillLog(
    cwd,
    "1127-example",
    "ship-prune-skills.md",
    [
      "# Pruned Skills",
      "| Skill | Status | Recommendation | Reason |",
      "| --- | --- | --- | --- |",
      "| old.name | pruned | recommend permanent | read by earlier task |",
    ].join("\n"),
  );
  expect([
    ...priorBuildInstalls(
      "## Newly Installed\n- `.agents/skills/slash.name/` — `publisher/skills@slash.name`\n",
    ),
  ]).toEqual(["slash.name"]);
  const result = await skillReport(cwd, "recommend");
  expect(result.code).toBe(0);
  const row = (text: string, name: string) =>
    text.split("\n").find((line) => line.startsWith(`| ${name} |`));
  for (const name of ["slash.name", "linked.name"])
    expect(row(result.text, name)).toContain("recommend permanent");
  for (const name of ["folder.name", "bare.name", "indented.name", "unrelated.name"])
    expect(row(result.text, name)).toContain("don't promote");
  expect(result.text).toContain(
    "| old.name | pruned | recommend permanent | read by earlier task |",
  );
  expect(called()).toEqual([]);
  const pruned = await skillReport(cwd, "prune");
  expect(pruned.code).toBe(0);
  expect(pruned.text).toContain(
    "| old.name | pruned | recommend permanent | read by earlier task |",
  );
  expect(pruned.text).toMatch(/\| linked\.name \| pruned \| recommend permanent \|/);
  const resumed = await skillReport(cwd, "recommend");
  expect(resumed.code).toBe(0);
  expect(resumed.text).toBe(pruned.text);
});

it("returns structured recommendations without an artifact and skips a missing registry", async () => {
  const cwd = checkout({ folders: ["unused", "bkit-build"] });
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(
    ["skills", "recommend", "--fid=1127-example", "--month=202612", "--json"],
    [skillsCommand],
    {
      classicVerbs: new Set(),
      cwd,
      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
    },
  );
  expect(code).toBe(0);
  expect(JSON.parse(out.join(""))).toEqual({
    recommendations: [
      expect.objectContaining({
        skill: "unused",
        recommendation: "don't promote",
        priorBuilds: [],
        readLogs: [],
        reason: expect.any(String),
      }),
    ],
    skipped: null,
  });
  expect(fs.existsSync(path.join(cwd, "docs"))).toBe(false);
  expect(fs.readFileSync(path.join(cwd, ".agents/skills.md"), "utf-8")).toBe("# Skills\n");
  expect(fs.existsSync(path.join(cwd, ".agents/skills/unused"))).toBe(true);
  const missing = checkout({ folders: ["unused"], registry: null });
  for (const scenario of [
    { flags: [], files: [".agents"] },
    { flags: ["--artifact=ship-prune-skills.md"], files: [".agents", "ship-prune-skills.md"] },
  ]) {
    out.length = 0;
    err.length = 0;
    const result = await runCommand(
      ["skills", "recommend", "--fid=1127-example", "--month=202612", ...scenario.flags, "--json"],
      [skillsCommand],
      {
        classicVerbs: new Set(),
        cwd: missing,
        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
      },
    );
    expect(result).toBe(0);
    expect(JSON.parse(out.join(""))).toEqual({ recommendations: [], skipped: "no-registry" });
    expect(err.join("")).toContain(
      "WARNING .agents/skills.md missing — skill prune skipped, nothing uninstalled",
    );
    expect(fs.readdirSync(missing).sort()).toEqual(scenario.files);
    expect(fs.existsSync(path.join(missing, ".agents/skills.md"))).toBe(false);
    expect(fs.existsSync(path.join(missing, ".agents/skills/unused"))).toBe(true);
  }
  expect(fs.readFileSync(path.join(missing, "ship-prune-skills.md"), "utf-8").trim()).toBe(
    "Skipped: .agents/skills.md missing — skill prune skipped.",
  );
  expect(called()).toEqual([]);
});

it("reports both prior build identifiers from current install bullets and current log filenames on resume", async () => {
  const cwd = checkout({ folders: ["both-evidence", "unrelated"] });
  for (const fid of ["1113-second", "1111-first"])
    skillLog(
      cwd,
      fid,
      "build-install-skills.md",
      "## Newly Installed\n- `.agents/skills/both-evidence/` — `owner/repo@both-evidence`\n- `.agents/skills/both-evidence/` — `owner/repo@both-evidence`\n",
    );
  for (const file of ["build-plan-tasks-2-log.md", "build-plan-tests-1-log.md"])
    skillLog(
      cwd,
      "1127-example",
      file,
      "SKILL — read: `.agents/skills/both-evidence/SKILL.md`\n".repeat(2),
    );
  skillLog(
    cwd,
    "1127-example",
    "build-plan-verify-1-1.md",
    "SKILL — read: `.agents/skills/unrelated/SKILL.md`\n",
  );
  skillLog(
    cwd,
    "1127-example",
    "build-install-skills.md",
    "## Newly Installed\n- `.agents/skills/unrelated/` — `owner/repo@unrelated`\n",
  );
  skillLog(
    cwd,
    "1111-first",
    "build-plan-tasks-1-log.md",
    "SKILL — read: `.agents/skills/unrelated/SKILL.md`\n",
  );
  const first = await skillReport(cwd, "recommend");
  expect(first.code).toBe(0);
  const reason =
    "installed in earlier build(s) 1111-first, 1113-second and read in this build (build-plan-tasks-2-log.md, build-plan-tests-1-log.md)";
  expect(first.json).toMatchObject({
    skipped: null,
    recommendations: [
      expect.objectContaining({
        skill: "both-evidence",
        recommendation: "recommend permanent",
        priorBuilds: ["1111-first", "1113-second"],
        readLogs: ["build-plan-tasks-2-log.md", "build-plan-tests-1-log.md"],
        reason,
      }),
      expect.objectContaining({
        skill: "unrelated",
        recommendation: "don't promote",
        priorBuilds: [],
        readLogs: [],
      }),
    ],
  });
  expect(first.text).toContain(reason);
  expect(first.text).not.toContain("build-plan-verify-1-1.md");
  expect((await skillReport(cwd, "recommend")).text).toBe(first.text);
  expect(called()).toEqual([]);
  const pruned = await skillReport(cwd, "prune");
  expect(pruned.code).toBe(0);
  expect(pruned.text).toContain(`| both-evidence | pruned | recommend permanent | ${reason} |`);
  const resumed = await skillReport(cwd, "recommend");
  expect(resumed.code).toBe(0);
  expect(resumed.text).toBe(pruned.text);
  expect((await skillReport(cwd, "prune")).text).toBe(pruned.text);
});

it("recommends permanent when an earlier feature build-install-skills.md installed the skill", async () => {
  const pinned = "- `.agents/skills/keep-me/` — `owner/repo@keep-me`";
  const older = [
    "- `keep-me` — `owner/repo@Hook Development`",
    "| `keep-me` | `owner/repo@keep-me` |",
    "keep-me — `owner/repo@keep-me`",
    "owner/repo@keep-me",
    "Installed `.agents/skills/keep-me/` for the feature.",
    "- `.agents/skills/keep-me` — `owner/repo@keep-me`",
  ];
  const permanent = /keep-me[^\n]*recommend permanent[^\n]*earlier build/;
  const dropped = /keep-me[^\n]*don't promote/;
  for (const [shape, expected] of [
    [pinned, permanent],
    ...older.map((o) => [o, dropped] as const),
  ] as const) {
    const cwd = checkout({ folders: ["keep-me", "ignore-me"] });
    skillLog(
      cwd,
      "1111-earlier",
      "build-install-skills.md",
      `## Newly Installed\n\n${shape}\n  - \`ignore-me\`\nUse owner/repo@latest.\n`,
    );
    const r = await skillReport(cwd, "recommend");
    expect(r.code).toBe(0);
    expect(r.text).toMatch(expected);
    expect(r.text).toMatch(/ignore-me[^\n]*don't promote/);
    expect(called()).toEqual([]);
  }
});

it("ignores linked skill reads with dot-dot segments or paths outside the skill folder", async () => {
  expect([
    ...readSkillsInBuild(
      [
        "SKILL — read: `.agents/skills/x/../../foo.md`",
        "SKILL — read: `.agents/skills/x/sub/../../foo.md`",
        "SKILL — read: `.agents/skills/../x/SKILL.md`",
        "SKILL — read: `docs/x/SKILL.md`",
        "SKILL — read: `other/.agents/skills/x/SKILL.md`",
        "SKILL — read: `.agents/skills/ok/references/topic.md`",
      ].join("\n"),
    ),
  ]).toEqual(["ok"]);
  const cwd = checkout({ folders: ["x", "foo", "ok"] });
  skillLog(
    cwd,
    "1127-example",
    "build-plan-tasks-1-log.md",
    [
      "SKILL — read: `.agents/skills/x/../../foo.md`",
      "SKILL — read: `.agents/skills/x/../foo/SKILL.md`",
      "SKILL — read: `docs/x/SKILL.md`",
      "SKILL — read: `.agents/skills/ok/SKILL.md`",
    ].join("\n"),
  );
  const r = await skillReport(cwd, "recommend");
  expect(r.code).toBe(0);
  expect(r.text).toMatch(/\| ok \|[^\n]*recommend permanent/);
  expect(r.text).toMatch(/\| x \|[^\n]*don't promote/);
  expect(r.text).toMatch(/\| foo \|[^\n]*don't promote/);
  expect(called()).toEqual([]);
});

it("recommends permanent when a build-plan log in this feature read the skill and don't promote otherwise", async () => {
  const cwd = checkout({ folders: ["read-me", "unused"] });
  skillLog(
    cwd,
    "1127-example",
    "build-plan-tasks-1-log.md",
    "SKILL — read: `.agents/skills/read-me/SKILL.md`\n",
  );
  const r = await skillReport(cwd, "recommend");
  expect(r.code).toBe(0);
  expect(r.text).toMatch(/read-me[^\n]*recommend permanent/);
  expect(r.text).toMatch(/unused[^\n]*don't promote/);
  expect(r.text).toMatch(/read/i);
  expect(called()).toEqual([]);
});

it("preserves existing pruned rows in ship-prune-skills.md when recommend and prune --artifact re-run on resume", async () => {
  const cwd = checkout({ folders: ["read-me"] });
  skillLog(
    cwd,
    "1127-example",
    "build-plan-tests-1-log.md",
    "SKILL — read: `.agents/skills/read-me/SKILL.md`\n",
  );
  expect((await skillReport(cwd, "recommend")).code).toBe(0);
  const first = await skillReport(cwd, "prune");
  expect(first.code).toBe(0);
  expect(first.text).toMatch(/read-me[^\n]*pruned/);
  expect(first.text).toMatch(/read-me[^\n]*recommend permanent/);
  const resumed = await skillReport(cwd, "recommend");
  expect(resumed.code).toBe(0);
  expect(resumed.text).toContain("read-me");
  expect(resumed.text).toContain("recommend permanent");
  expect(resumed.text).toContain("pruned");
  const again = await skillReport(cwd, "prune");
  expect(again.code).toBe(0);
  expect(again.text).toBe(resumed.text);
});

it("handles missing .agents/skills.md and failed removals across recommend and prune --artifact without editing .agents/skills.md", async () => {
  const missing = checkout({ folders: ["read-me"], registry: null });
  expect((await skillReport(missing, "recommend")).code).toBe(0);
  const skipped = await skillReport(missing, "prune");
  expect(skipped.code).toBe(0);
  expect(skipped.json.skipped).toBe("no-registry");
  expect(fs.existsSync(path.join(missing, ".agents/skills.md"))).toBe(false);
  expect(fs.existsSync(path.join(missing, ".agents/skills/read-me"))).toBe(true);
  const cwd = checkout({ folders: ["read-me"], registry: "# Permanent\n" });
  skillLog(
    cwd,
    "1127-example",
    "build-plan-tasks-1-log.md",
    "SKILL — read: `.agents/skills/read-me/SKILL.md`\n",
  );
  expect((await skillReport(cwd, "recommend")).code).toBe(0);
  process.env.STUB_FAIL = "read-me";
  const failed = await skillReport(cwd, "prune");
  expect(failed.code).toBe(0);
  expect(failed.text).toContain("recommend permanent");
  expect(failed.text).toContain("failed (still installed)");
  expect(fs.readFileSync(path.join(cwd, ".agents/skills.md"), "utf-8")).toBe("# Permanent\n");
});

it("rewrites the --artifact report with pruned and failed statuses while keeping prune JSON output unchanged", async () => {
  const cwd = checkout({ folders: ["a-good", "b-fail", "bkit-build"] });
  expect((await skillReport(cwd, "recommend")).code).toBe(0);
  process.env.STUB_FAIL = "b-fail";
  const r = await skillReport(cwd, "prune");
  expect(r.code).toBe(0);
  expect(r.json).toEqual({
    removed: ["a-good"],
    kept: ["bkit-build"],
    failed: ["b-fail"],
    skipped: null,
  });
  expect(r.text).toMatch(/a-good[^\n]*pruned/);
  expect(r.text).toMatch(/b-fail[^\n]*failed \(still installed\)/);
  expect(fs.existsSync(path.join(cwd, ".agents/skills/a-good"))).toBe(false);
  expect(fs.existsSync(path.join(cwd, ".agents/skills/b-fail"))).toBe(true);
});

async function prune(cwd: string) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(["skills", "prune", "--json"], [skillsCommand], {
    classicVerbs: new Set(),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

describe("bkit skills prune", () => {
  it("uninstalls unlisted skills from the union of folders and lock keys, never bkit-*", async () => {
    const cwd = checkout({
      folders: ["bkit-build", "find-skills", "react-forms"],
      lock: ["find-skills", "stale-lock-only"],
      registry: "# Skills\n\nbkit-build\nfind-skills\n",
    });
    const r = await prune(cwd);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      removed: ["react-forms", "stale-lock-only"],
      kept: ["bkit-build", "find-skills"],
      failed: [],
      skipped: null,
    });
    expect(called()).toEqual(["skills remove react-forms -y", "skills remove stale-lock-only -y"]);
    expect(fs.existsSync(path.join(cwd, ".agents/skills/react-forms"))).toBe(false);
  });

  it("matches whole names only: a listed name inside a longer one does not keep it", async () => {
    const cwd = checkout({
      folders: ["forms", "react-forms", "forms-v2"],
      registry: "| react-forms | `forms-v2` |\n",
    });
    expect((await prune(cwd)).json.removed).toEqual(["forms"]);
  });

  it("treats regex characters in a skill name literally", async () => {
    const cwd = checkout({ folders: ["a.b"], registry: "axb\n" });
    expect((await prune(cwd)).json.removed).toEqual(["a.b"]);
  });

  it("skips the prune with a warning without .agents/skills.md, uninstalling nothing (exit 0)", async () => {
    const cwd = checkout({ folders: ["find-skills"], registry: null });
    const r = await prune(cwd);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ removed: [], kept: [], failed: [], skipped: "no-registry" });
    expect(r.err).toContain("WARNING .agents/skills.md missing — skill prune skipped");
    expect(called()).toEqual([]);
    expect(fs.existsSync(path.join(cwd, ".agents/skills/find-skills"))).toBe(true);
  });

  it("prunes by folders alone when skills-lock.json is unreadable, and says so", async () => {
    const cwd = checkout({ folders: ["x-skill"], lock: "{not json" });
    const r = await prune(cwd);
    expect(r.code).toBe(0);
    expect(r.json.removed).toEqual(["x-skill"]);
    expect(r.err).toContain("not valid JSON");
  });

  it("reports a skill the CLI failed to uninstall, carries on with the rest, and exits 0", async () => {
    const cwd = checkout({ folders: ["a-skill", "b-skill"] });
    process.env.STUB_FAIL = "a-skill";
    const r = await prune(cwd);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ removed: ["b-skill"], failed: ["a-skill"] });
    expect(r.err).toContain("boom");
    expect(r.err).toContain("WARNING could not uninstall a-skill");
  });

  it("stops calling a CLI that could not run (127) and lists what is left installed", async () => {
    const cwd = checkout({ folders: ["a-skill", "b-skill"] });
    process.env.STUB_EXIT = "127";
    const r = await prune(cwd);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ removed: [], failed: ["a-skill", "b-skill"] });
    expect(r.err).toContain("could not run");
    expect(called()).toHaveLength(1);
  });

  it("runs from the checkout top even when called from a subfolder", async () => {
    const cwd = checkout({ folders: ["x-skill"] });
    spawnSync("git", ["init", "-q"], { cwd });
    fs.mkdirSync(path.join(cwd, "sub"));
    expect((await prune(path.join(cwd, "sub"))).json.removed).toEqual(["x-skill"]);
    expect(fs.existsSync(path.join(cwd, ".agents/skills/x-skill"))).toBe(false);
  });

  it("does nothing when no skills are installed", async () => {
    const r = await prune(checkout({}));
    expect(r.json).toEqual({ removed: [], kept: [], failed: [], skipped: null });
  });

  it("keeps bkit-* skills, from folders or the lock, even when .agents/skills.md does not list them", async () => {
    const cwd = checkout({
      folders: ["bkit-build", "x-skill"],
      lock: ["bkit-ship"],
      registry: "# Skills\n",
    });
    const r = await prune(cwd);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      removed: ["x-skill"],
      kept: ["bkit-build", "bkit-ship"],
      failed: [],
      skipped: null,
    });
    expect(called()).toEqual(["skills remove x-skill -y"]);
  });
});

describe("helpers", () => {
  it("listedIn treats - as part of a name", () => {
    expect(listedIn("- find-skills\n", "find-skills")).toBe(true);
    expect(listedIn("find-skills-pro\n", "find-skills")).toBe(false);
    expect(listedIn("x/find-skills.md", "find-skills")).toBe(true);
  });

  it("installedSkills ignores files beside the folders", () => {
    const cwd = checkout({ folders: ["one"] });
    fs.writeFileSync(path.join(cwd, ".agents/skills/README.md"), "");
    expect(installedSkills(cwd, () => undefined)).toEqual(["one"]);
  });
});

it("counts a pinned install bullet whose skill id contains spaces as an earlier install", () => {
  expect(
    [
      ...priorBuildInstalls(
        [
          "## Newly Installed",
          "- `.agents/skills/hook-development/` — `anthropics/claude-code@Hook Development`",
          "  - `.agents/skills/indented-one/` — `anthropics/claude-code@Indented One`",
          "- `.agents/skills/no-slash` — `anthropics/claude-code@No Slash`",
          "- `.agents/skills/plain/` — `anthropics/claude-code@plain`",
          "Installed `.agents/skills/prose/` for `anthropics/claude-code@Prose Skill`.",
          "- `hook-slug` — `anthropics/claude-code@Hook Slug`",
        ].join("\n"),
      ),
    ].sort(),
  ).toEqual(["hook-development", "plain"]);
});

it("marks a pruned skill without a recommendation row as not evaluated", async () => {
  const cwd = checkout({ folders: ["read-me"] });
  skillLog(
    cwd,
    "1127-example",
    "build-plan-tasks-1-log.md",
    "SKILL — read: `.agents/skills/read-me/SKILL.md`\n",
  );
  const r = await skillReport(cwd, "prune");
  expect(r.code).toBe(0);
  expect(r.json.removed).toEqual(["read-me"]);
  const row = r.text.split("\n").find((line) => line.startsWith("| read-me |"));
  expect(row).toBeDefined();
  expect(row).toMatch(/\| pruned \| not evaluated \|/);
  expect(row).toMatch(/recommend/);
  expect(row).not.toContain("don't promote");
  expect(row).not.toContain("recommend permanent");
});

it("keeps pruned rows from a padded report on resume", async () => {
  const cwd = checkout({ folders: [] });
  skillLog(
    cwd,
    "1127-example",
    "ship-prune-skills.md",
    [
      "## Pruned Skills",
      "",
      "<!-- prettier-ignore -->",
      "| Skill  | Status                   | Recommendation       | Reason            |",
      "| ------ | ------------------------ | -------------------- | ----------------- |",
      "| a-good | pruned                   | recommend permanent  | read by earlier   |",
      "",
    ].join("\n"),
  );
  const r = await skillReport(cwd, "recommend");
  expect(r.code).toBe(0);
  expect(r.text).toContain("| a-good | pruned | recommend permanent | read by earlier |");
  expect(r.text).not.toContain("None.");
  expect(r.text).toMatch(/<!-- prettier-ignore -->\n\| Skill \|/);
});
