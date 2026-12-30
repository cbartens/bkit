// audits/templates/context-templates.test.ts — the per-provider context-fetch templates in
// `.bkit/templates/context/`.
//
// A consumer copies these blocks below `bkit:end` in `.agents/context.md`, where
// `/bkit-debug` runs every fetch block and cloud setup runs every provision block. The
// markers pair up the way those parsers read them, and a block whose CLI or token is
// missing self-skips loudly (`exit 0` plus a `[context-fetch:<name>] skipped —` breadcrumb).

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterAll, describe, expect, it } from "vitest";

import { scopeCiRunLookups } from "../../install/context-ci-workflow";
import { syncTemplateCopies } from "../../install/template-copies";
import { getCoreRoot, getPkgRoot, getTemplatesRoot } from "../../shared/package-roots";
import { blockBoundsOutput } from "../../checks/before/context-fetch";
import type { WriteSet } from "../../install/write";

const CONTEXT_DIR = path.join(getTemplatesRoot(), "context");
const files = fs
  .readdirSync(CONTEXT_DIR)
  .filter((f) => f.endsWith(".md"))
  .sort();

const SAFE_PATH = process.env.PATH ?? "/usr/bin:/bin";

type Block = { kind: "start" | "provision"; name: string; body: string };

/** Fetch and provision blocks in file order, each with its fenced bash body. */
function parseBlocks(text: string): { blocks: Block[]; unbalanced: string[] } {
  const blocks: Block[] = [];
  const unbalanced: string[] = [];
  let cur: { kind: Block["kind"]; name: string; body: string[] } | null = null;
  let inFence = false;
  for (const line of text.split("\n")) {
    const start = /^<!-- context-fetch:start ([\w.-]+)(?: context=\w+)? -->$/.exec(line);
    const prov = /^<!-- context-fetch:provision ([\w.-]+) -->$/.exec(line);
    if (start || prov) {
      if (cur) unbalanced.push(`${cur.name}: opened before the previous block ended`);
      cur = { kind: start ? "start" : "provision", name: (start ?? prov)![1]!, body: [] };
      inFence = false;
      continue;
    }
    if (/^<!-- context-fetch:end -->$/.test(line)) {
      if (!cur) unbalanced.push("end marker with no open block");
      else blocks.push({ kind: cur.kind, name: cur.name, body: cur.body.join("\n") });
      cur = null;
      continue;
    }
    if (line.startsWith("<!-- context-fetch:")) unbalanced.push(`unparsed marker: ${line}`);
    if (cur && line.startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (cur && inFence) cur.body.push(line);
  }
  if (cur) unbalanced.push(`${cur.name}: never ended`);
  return { blocks, unbalanced };
}

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-context-tpl-"));
afterAll(() => fs.rmSync(scratch, { recursive: true, force: true }));

function findBlock(text: string, kind: Block["kind"], name: string): Block | undefined {
  return parseBlocks(text).blocks.find((b) => b.kind === kind && b.name === name);
}

describe(".bkit/templates/context/", () => {
  it("ships the provider set", () => {
    expect(files).toEqual(
      expect.arrayContaining([
        "bkit-expo.md",
        "bkit-github.md",
        "bkit-maestro.md",
        "bkit-playwright.md",
        "bkit-vercel.md",
      ]),
    );
    expect(files.length).toBeGreaterThanOrEqual(13);
  });

  it.each(files)("%s: every block is named, closed, and carries a bash body", (file) => {
    const { blocks, unbalanced } = parseBlocks(
      fs.readFileSync(path.join(CONTEXT_DIR, file), "utf-8"),
    );
    expect(unbalanced).toEqual([]);
    expect(blocks.length).toBeGreaterThan(0);
    for (const b of blocks) expect(b.body.trim(), `${file} ${b.kind} ${b.name}`).not.toBe("");
  });

  it.each(files)("%s: a provision block self-guards on its CLI", (file) => {
    const { blocks } = parseBlocks(fs.readFileSync(path.join(CONTEXT_DIR, file), "utf-8"));
    for (const b of blocks.filter((x) => x.kind === "provision")) {
      expect(b.body, `${file} provision ${b.name}`).toMatch(
        /command -v [\w.-]+ >\/dev\/null 2>&1[\s\\]*\|\|/,
      );
    }
  });

  // Clean env: no tokens, a throwaway HOME (no gh / gcloud login), a cwd outside any repo.
  const fetchBlocks = files.flatMap((file) =>
    parseBlocks(fs.readFileSync(path.join(CONTEXT_DIR, file), "utf-8"))
      .blocks.filter((b) => b.kind === "start")
      .map((b) => ({ file, ...b })),
  );

  it.each(fetchBlocks)("$file: $name self-skips with no credentials", ({ name, body }) => {
    const home = fs.mkdtempSync(path.join(scratch, "home-"));
    const script = path.join(home, "block.sh");
    fs.writeFileSync(script, `${body}\n`, "utf-8");
    const r = spawnSync("bash", [script], {
      cwd: home,
      encoding: "utf-8",
      timeout: 30_000,
      env: {
        PATH: SAFE_PATH,
        HOME: home,
        GH_CONFIG_DIR: path.join(home, "gh"),
        CLOUDSDK_CONFIG: path.join(home, "gcloud"),
        GIT_CEILING_DIRECTORIES: path.dirname(home),
      },
    });
    expect(r.status, r.stderr).toBe(0);
    expect(r.stderr).toContain(`[context-fetch:${name}] skipped —`);
    expect(r.stdout).toBe("");
  });

  /**
   * The last line of a block's leading comment header, or `null` when it opens with code.
   * `.agents/context.md` § Context Fetch promises the knobs sit "in the block's
   * `# Customise:` comment, last comment before the body".
   */
  const lastCommentLine = (body: string): string | null => {
    const lines = body.split("\n");
    let last = -1;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i]!.startsWith("#")) last = i;
      else if (lines[i]!.trim() !== "") break;
    }
    return last === -1 ? null : lines[last]!;
  };

  it.each(fetchBlocks)(
    "$file: $name bounds its own output at the source",
    ({ file, name, body }) => {
      expect(blockBoundsOutput(body.split("\n")), `${file} ${name}`).toBe(true);
    },
  );

  it.each(fetchBlocks)(
    "$file: $name ends its comment header with a `# Customise:` line",
    ({ file, name, body }) => {
      expect(lastCommentLine(body), `${file} ${name}`).toMatch(/^# Customise:/);
    },
  );

  // The positive-control sentence is a suggested addendum, not a universal one: five shipped
  // fetch blocks (github ci / diff, tavily, playwright, maestro) do not carry it, so only the
  // blocks that DO name a positive control are pinned to the canonical wording.
  it("states a positive control the same way wherever a `# Customise:` comment carries one", () => {
    const named = fetchBlocks.filter((b) => b.body.includes("Positive control"));
    expect(named.length).toBeGreaterThan(0);
    for (const b of named) {
      expect(b.body, `${b.file} ${b.name}`).toMatch(
        /Positive control \(suggested\): .*reader broken, not clean\./,
      );
    }
  });

  it("rejects a fetch block that bounds nothing (the audit's own red case)", () => {
    const text =
      "<!-- context-fetch:start dump context=runtime -->\n" +
      "```bash\n# Whole-run dump.\n" +
      'gh run view "$RUN_ID" --log\n' +
      "```\n" +
      "<!-- context-fetch:end -->\n";
    const fetchBlocksInFixture = parseBlocks(text).blocks.filter((b) => b.kind === "start");
    expect(fetchBlocksInFixture).toHaveLength(1);
    expect(fetchBlocksInFixture.every((b) => blockBoundsOutput(b.body.split("\n")))).toBe(false);
  });

  it("rejects a block whose only bound words sit in its mandated `# Customise:` comment", () => {
    const text =
      "<!-- context-fetch:start dump context=runtime -->\n" +
      "```bash\n" +
      "# Customise: raise --limit as needed.\n" +
      'gh run view "$RUN_ID" --log\n' +
      "```\n" +
      "<!-- context-fetch:end -->\n";
    const fetchBlocksInFixture = parseBlocks(text).blocks.filter((b) => b.kind === "start");
    expect(fetchBlocksInFixture).toHaveLength(1);
    expect(fetchBlocksInFixture.every((b) => blockBoundsOutput(b.body.split("\n")))).toBe(false);
  });

  // Other workflows on the branch (a security scan, a cloud agent) can finish after the CI
  // workflow and pass, so an unscoped `--limit 1` reads their run and reports nothing failing.
  const runLookups = (text: string): string[] =>
    text
      .split("\n")
      .filter((l) => /gh run list --branch "\$\(git branch --show-current\)"/.test(l));

  it.each([
    ...files.map((f) => path.join(CONTEXT_DIR, f)),
    path.join(getPkgRoot(), ".agents", "context.md"),
  ])("%s: every lookup of the current branch's runs reads only the CI workflow", (abs) => {
    for (const line of runLookups(fs.readFileSync(abs, "utf-8"))) {
      expect(line, abs).toContain('--workflow "$CI_WORKFLOW"');
    }
  });

  // bkit-github.md's `context=ci` block names its workflow before `--branch`, so the migration
  // scopes an older copy's `RUN_JSON` lookup in place but cannot produce the current block.
  it("the upgrade migration turns each shipped unscoped lookup into the template's lines", () => {
    const scopedFiles = files.filter(
      (f) => runLookups(fs.readFileSync(path.join(CONTEXT_DIR, f), "utf-8")).length > 0,
    );
    expect(scopedFiles).toEqual(["bkit-maestro.md", "bkit-playwright.md"]);
    for (const f of scopedFiles) {
      const current = fs.readFileSync(path.join(CONTEXT_DIR, f), "utf-8");
      const old = current
        .replace(/^CI_WORKFLOW="\$\{CI_WORKFLOW:-bkit-ci\.yml\}"\n/gm, "")
        .replace(/ --workflow "\$CI_WORKFLOW"/g, "");
      const managed = "<!-- bkit:start -->\n<!-- bkit:end -->\n";
      const migrated = scopeCiRunLookups(managed + old, "bkit-ci.yml").content;
      for (const line of runLookups(current)) expect(migrated, f).toContain(line);
      expect(migrated.match(/^CI_WORKFLOW=/gm)?.length, f).toBe(runLookups(current).length);
    }
  });

  it("names no maintainer: no bartens string in the context templates", () => {
    const sources = [
      ...files.map((f) => path.join(CONTEXT_DIR, f)),
      path.join(getCoreRoot(), ".agents", "context.md"),
    ];
    for (const abs of sources) {
      expect(fs.readFileSync(abs, "utf-8"), abs).not.toMatch(/\bc?bartens\b/i);
    }
  });

  it("install copies them into .bkit/templates/context/", () => {
    const cwd = fs.mkdtempSync(path.join(scratch, "consumer-"));
    const ws: WriteSet = { writes: [] };
    const changes = syncTemplateCopies(cwd, { dryRun: false, ws });
    for (const f of files) {
      expect(changes.added).toContain(path.join("context", f));
      expect(fs.readFileSync(path.join(cwd, ".bkit", "templates", "context", f))).toEqual(
        fs.readFileSync(path.join(CONTEXT_DIR, f)),
      );
    }
  });

  it("bkit-serena.md provision block fails cleanly with an unavailable message when uv is absent", () => {
    const serenaDoc = fs.readFileSync(path.join(CONTEXT_DIR, "bkit-serena.md"), "utf-8");
    const block = findBlock(serenaDoc, "provision", "serena");
    expect(block).toBeDefined();

    const home = fs.mkdtempSync(path.join(scratch, "serena-no-uv-"));
    const emptyBin = fs.mkdtempSync(path.join(scratch, "empty-bin-"));
    const script = path.join(home, "provision-serena.sh");
    fs.writeFileSync(script, `${block!.body}\n`, "utf-8");

    const r = spawnSync("/bin/bash", [script], {
      cwd: home,
      encoding: "utf-8",
      timeout: 10_000,
      env: {
        PATH: emptyBin,
        HOME: home,
      },
    });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("serena unavailable: uv not installed");
    expect(r.stdout).toBe("");

    const serenaOnlyBin = fs.mkdtempSync(path.join(scratch, "serena-only-bin-"));
    fs.writeFileSync(path.join(serenaOnlyBin, "serena"), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
    const guarded = spawnSync("/bin/bash", [script], {
      cwd: home,
      encoding: "utf-8",
      timeout: 10_000,
      env: {
        PATH: serenaOnlyBin,
        HOME: home,
      },
    });
    expect(guarded.status, guarded.stderr).toBe(0);
  });

  describe("bkit-graphify.md provision block", () => {
    const block = files.includes("bkit-graphify.md")
      ? findBlock(
          fs.readFileSync(path.join(CONTEXT_DIR, "bkit-graphify.md"), "utf-8"),
          "provision",
          "graphify",
        )
      : undefined;
    const spec = /^GRAPHIFY_SPEC="([^"]+)"$/m.exec(
      fs.readFileSync(
        path.join(getTemplatesRoot(), "scripts", "graphify", "bkit-graphify.sh"),
        "utf-8",
      ),
    )![1]!;
    const pinned = spec.split("==")[1]!;

    /** Runs the recipe with stub commands: `uid` is the setup user, `installed` a release or "". */
    function provision(uid: string, installed: string) {
      const dir = fs.mkdtempSync(path.join(scratch, "graphify-"));
      const stub = (name: string, body: string): void =>
        fs.writeFileSync(path.join(dir, name), `#!/bin/sh\n${body}\n`, { mode: 0o755 });
      stub("id", `echo ${uid}`);
      stub("uv", 'echo "uv dir=$UV_TOOL_DIR bin=$UV_TOOL_BIN_DIR $*"');
      stub("chmod", 'echo "chmod $*"');
      if (installed !== "") stub("graphify", `echo "graphify ${installed}"`);
      const r = spawnSync("/bin/bash", ["-c", block!.body], {
        cwd: dir,
        encoding: "utf-8",
        timeout: 10_000,
        env: { PATH: `${dir}:/usr/bin:/bin`, HOME: dir },
      });
      expect(r.status, r.stderr).toBe(0);
      return r.stdout.trim();
    }

    const ROOT_INSTALL =
      `uv dir=/opt/uv-tools bin=/usr/local/bin tool install --force ${spec}\n` +
      "chmod -R a+rX /opt/uv-tools";
    const USER_INSTALL = `uv dir= bin= tool install --force ${spec}`;

    it("pins the release GRAPHIFY_SPEC names, and no other", () => {
      expect(spec).toMatch(/^graphifyy\[sql\]==\d+\.\d+\.\d+$/);
      expect(block?.body).toContain(`'${spec}'`);
      expect(new Set(block!.body.match(/\d+\.\d+\.\d+/g))).toEqual(new Set([pinned]));
    });

    it.each([
      ["root, not installed", "0", "", ROOT_INSTALL],
      ["root, another release installed", "0", "0.0.1", ROOT_INSTALL],
      ["root, the pinned release installed", "0", pinned, ""],
      ["non-root, not installed", "1000", "", USER_INSTALL],
      ["non-root, another release installed", "1000", "0.0.1", USER_INSTALL],
      ["non-root, the pinned release installed", "1000", pinned, ""],
    ])("%s", (_case, uid, installed, expected) => {
      expect(provision(uid, installed)).toBe(expected);
    });

    it("exits 1 with an unavailable message when uv is absent", () => {
      const emptyBin = fs.mkdtempSync(path.join(scratch, "graphify-no-uv-"));
      const r = spawnSync("/bin/bash", ["-c", block!.body], {
        encoding: "utf-8",
        timeout: 10_000,
        env: { PATH: emptyBin, HOME: emptyBin },
      });
      expect(r.status).toBe(1);
      expect(r.stderr.trim().split("\n").at(-1)).toBe("graphify unavailable: uv not installed");
    });
  });

  it("bkit-tavily.md fallback names every host family's web tools", () => {
    const tavilyDoc = fs.readFileSync(path.join(CONTEXT_DIR, "bkit-tavily.md"), "utf-8");
    const prose = tavilyDoc.slice(0, tavilyDoc.indexOf("<!-- context-fetch:start"));
    const block = findBlock(tavilyDoc, "start", "tavily");
    expect(block).toBeDefined();

    const home = fs.mkdtempSync(path.join(scratch, "tavily-fallback-"));
    const script = path.join(home, "fetch-tavily.sh");
    fs.writeFileSync(script, `${block!.body}\n`, "utf-8");

    const r = spawnSync("/bin/bash", [script], {
      cwd: home,
      encoding: "utf-8",
      timeout: 10_000,
      env: {
        PATH: SAFE_PATH,
        HOME: home,
        QUERY: "upstream library error signature",
      },
    });
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toBe("");
    expect(r.stderr).toContain("[context-fetch:tavily] skipped — BKIT_TAVILY_API_KEY unset.");

    for (const host of ["Claude", "Codex", "Antigravity", "Cursor", "OpenCode"]) {
      const pattern = new RegExp(`\\b${host}\\b`, "i");
      expect(prose, `prose missing ${host}`).toMatch(pattern);
      expect(r.stderr, `stderr fallback missing ${host}`).toMatch(pattern);
    }
  });

  it("live .agents/context.md graphify block stays synced with the template", () => {
    const liveDoc = fs.readFileSync(path.join(getPkgRoot(), ".agents", "context.md"), "utf-8");
    const consumerSection = liveDoc.slice(liveDoc.indexOf("<!-- bkit:end -->"));
    const template = fs.readFileSync(path.join(CONTEXT_DIR, "bkit-graphify.md"), "utf-8");
    const shipped = findBlock(template, "provision", "graphify")?.body;
    expect(shipped).toBeDefined();
    expect(findBlock(consumerSection, "provision", "graphify")?.body).toBe(shipped);
  });

  it("live .agents/context.md serena and tavily blocks stay synced with the updated templates", () => {
    const liveDoc = fs.readFileSync(path.join(getPkgRoot(), ".agents", "context.md"), "utf-8");
    const consumerSection = liveDoc.slice(liveDoc.indexOf("<!-- bkit:end -->"));
    const serenaTpl = fs.readFileSync(path.join(CONTEXT_DIR, "bkit-serena.md"), "utf-8");
    const tavilyTpl = fs.readFileSync(path.join(CONTEXT_DIR, "bkit-tavily.md"), "utf-8");

    const liveSerena = findBlock(consumerSection, "provision", "serena");
    const tplSerena = findBlock(serenaTpl, "provision", "serena");
    const liveTavily = findBlock(consumerSection, "start", "tavily");
    const tplTavily = findBlock(tavilyTpl, "start", "tavily");

    expect(liveSerena?.body).toBe(tplSerena?.body);
    expect(liveTavily?.body).toBe(tplTavily?.body);

    const home = fs.mkdtempSync(path.join(scratch, "live-serena-no-uv-"));
    const emptyBin = fs.mkdtempSync(path.join(scratch, "live-empty-bin-"));
    const script = path.join(home, "live-provision-serena.sh");
    fs.writeFileSync(script, `${liveSerena!.body}\n`, "utf-8");

    const serenaRun = spawnSync("/bin/bash", [script], {
      cwd: home,
      encoding: "utf-8",
      timeout: 10_000,
      env: {
        PATH: emptyBin,
        HOME: home,
      },
    });
    expect(serenaRun.status).toBe(1);
    expect(serenaRun.stderr).toContain("serena unavailable: uv not installed");

    for (const host of ["Claude", "Codex", "Antigravity", "Cursor", "OpenCode"]) {
      expect(liveTavily!.body, `live tavily block missing ${host}`).toMatch(
        new RegExp(`\\b${host}\\b`, "i"),
      );
    }
  });
});
