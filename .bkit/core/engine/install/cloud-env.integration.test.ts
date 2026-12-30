// T4 — egress fan-out parity.
//
// One derived set reaches three places that encode it differently. This asserts the
// single derived union is present in every surface after a REAL install — no mocks at
// the install boundary.
//
// The flag set includes `--opencode=…`: `.opencode/opencode.json` `permission.bash`
// only exists when an opencode provider is installed.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { spawnSync } from "node:child_process";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  BKIT_SHIPPED_NETWORK_DOMAINS,
  renderCloudContextFetchProvision,
  writeAntigravityCloudDoc,
  writeClaudeCloudDoc,
  writeCodexCloudDoc,
} from "./cloud-env";
import { BKIT_EGRESS_SOURCES } from "../shared/egress";
import { getTemplatesRoot } from "../shared/package-roots";
import { requireTsx } from "../../../../vitest.tsx-bin";
import { localLimit } from "../../../../vitest.timeout-budget";

let tmpDir: string;
let originalCwd: string;

beforeEach(() => {
  originalCwd = process.cwd();
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-egress-fanout-"));
  process.chdir(tmpDir);
});

afterEach(() => {
  process.chdir(originalCwd);
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

const here = path.dirname(new URL(import.meta.url).pathname);
const bkitInstallPath = path.resolve(here, "../cli.ts");
const read = (rel: string) => fs.readFileSync(path.join(tmpDir, rel), "utf-8");

describe("T4 — the derived egress set reaches every surface", () => {
  it.each(["github", "linear", "jira"] as const)(
    "--tracker=%s: the hook allowlist and claude WebFetch name it, and no cloud doc does",
    (tracker) => {
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify(
          { name: "fanout", version: "1.0.0", packageManager: "pnpm@10.34.3" },
          null,
          2,
        ),
      );
      fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });

      const result = spawnSync(
        requireTsx(),
        [
          bkitInstallPath,
          "install",
          "--claude",
          "--cursor",
          "--codex",
          "--opencode=openrouter",
          `--tracker=${tracker}`,
        ],
        {
          cwd: tmpDir,
          encoding: "utf-8",
          env: { ...process.env, NODE_NO_WARNINGS: "1" },
          timeout: 120_000,
        },
      );
      expect(result.status, `install crashed:\n${result.stdout}\n${result.stderr}`).toBe(0);

      // A base only the registry derives, plus the installed tracker's MCP bases.
      const trackerBases = BKIT_EGRESS_SOURCES.find((r) => r.id === `mcp-${tracker}`)!.bases;
      const probes = ["models.dev", ...trackerBases];
      for (const probe of probes) expect(BKIT_SHIPPED_NETWORK_DOMAINS).toContain(probe);

      const claudeCloud = read(path.join(".claude", "bkit-cloud.md"));
      const cursorCloud = read(path.join(".cursor", "bkit-cloud.md"));
      const codexCloudAbs = path.join(tmpDir, ".codex", "bkit-cloud.md");
      expect(fs.statSync(codexCloudAbs).mode & 0o777).toBe(0o600);
      const codexCloud = read(path.join(".codex", "bkit-cloud.md"));
      const allowlist = JSON.parse(read(path.join(".bkit", "allowlist.json"))) as {
        domains: string[];
      };
      const settings = JSON.parse(read(path.join(".claude", "settings.json"))) as {
        permissions: { allow: string[] };
      };
      const opencode = read(path.join(".opencode", "opencode.json"));
      for (const probe of probes) {
        // 1 — no cloud doc lists domains: the hosts' network is open
        for (const doc of [claudeCloud, cursorCloud, codexCloud]) {
          expect(doc).not.toContain(`\n${probe}\n`);
        }

        // 2 — .bkit/allowlist.json domains (every host's guardrails hook)
        expect(allowlist.domains).toContain(probe);

        // 3 — .claude/settings.json WebFetch grants
        expect(settings.permissions.allow).toContain(`WebFetch(domain:${probe})`);
      }

      // 4 — .opencode/opencode.json allows the fetch tool outright; the guard hook judges the host
      expect(
        (JSON.parse(opencode) as { permission: { webfetch: string } }).permission.webfetch,
      ).toBe("allow");

      // The installed tracker's server is the one bkit entry in every MCP config.
      const mcpKeys = (rel: string, key: "mcpServers" | "mcp") =>
        Object.keys((JSON.parse(read(rel)) as Record<string, object>)[key]);
      expect(mcpKeys(".mcp.json", "mcpServers")).toEqual([tracker]);
      expect(mcpKeys(path.join(".cursor", "mcp.json"), "mcpServers")).toEqual([tracker]);
      expect(mcpKeys(path.join(".opencode", "opencode.json"), "mcp")).toEqual([tracker]);

      // Absence leg: the installed hook carries no domain array of its own (same as the
      // template assertion).
      const hook = read(path.join(".cursor", "hooks", "bkit-guardrails.cjs"));
      expect(hook).not.toContain("SHIPPED_NETWORK_BASES");
    },
    180_000,
  );
});

// Provenance leg — claudeAllowDerived creates no drift: the check write-set is IDENTICAL
// with and without the provenance record.
describe("T14 — the provenance field contributes no bkit check drift", () => {
  it(
    "check reports the same write set with and without claudeAllowDerived present",
    () => {
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify(
          { name: "drift", version: "1.0.0", packageManager: "pnpm@10.34.3" },
          null,
          2,
        ),
      );
      fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });

      const run = (args: string[]) =>
        spawnSync(requireTsx(), [bkitInstallPath, ...args], {
          cwd: tmpDir,
          encoding: "utf-8",
          env: { ...process.env, NODE_NO_WARNINGS: "1" },
          timeout: 120_000,
        });

      expect(run(["install", "--claude"]).status).toBe(0);

      const writeCount = (out: string) => /(\d+) write\(s\) would occur/.exec(out)?.[1];

      const withField = writeCount(run(["check"]).stdout);
      expect(withField).toBeDefined();

      // strip the record and re-check: the count must not move
      const versionPath = path.join(tmpDir, ".bkit", "version");
      const v = JSON.parse(fs.readFileSync(versionPath, "utf-8")) as Record<string, unknown>;
      expect(Array.isArray(v.claudeAllowDerived)).toBe(true);
      expect((v.claudeAllowDerived as string[]).length).toBeGreaterThan(0);
      delete v.claudeAllowDerived;
      fs.writeFileSync(versionPath, JSON.stringify(v, null, 2) + "\n");

      expect(writeCount(run(["check"]).stdout)).toBe(withField);
    },
    localLimit(180_000),
  );
});

// The generated install-script pieces, executed by a real bash — string checks alone
// passed while a fresh Codex install silently skipped `pnpm install`.
describe("cloud install script pieces, run by bash", () => {
  const writeFile = (rel: string, content: string, mode = 0o644) => {
    const abs = path.join(tmpDir, rel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content, { encoding: "utf-8", mode });
  };
  const bash = (script: string, env: NodeJS.ProcessEnv = process.env) =>
    spawnSync("bash", ["-c", script], { cwd: tmpDir, encoding: "utf-8", env, timeout: 30_000 });
  const block = (name: string, body: string) =>
    `<!-- context-fetch:provision ${name} -->\n\`\`\`bash\n${body}\n\`\`\`\n<!-- context-fetch:end -->\n`;

  it("Codex: the dependency install runs in the repo after a download step leaves it", () => {
    const { GIT_DIR: _dir, GIT_WORK_TREE: _tree, GIT_INDEX_FILE: _index, ...env } = process.env;
    expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir, env }).status).toBe(0);
    writeFile("pnpm-lock.yaml", "");
    writeFile("bin/pnpm", '#!/bin/bash\necho "pnpm $* in $(pwd -P)"\n', 0o755);
    writeCodexCloudDoc(tmpDir, { DEFAULT_BRANCH: "main", PROJECT_NAME: "p", REPO_SLUG: "o/p" });
    const doc = read(".codex/bkit-cloud.md");
    const lines = String(/```bash\n(#!\/bin\/bash\n[\s\S]*?)```/.exec(doc)?.[1]).split("\n");
    const from = lines.indexOf('cd "$REPO_ROOT"');
    const to = lines.findIndex((l) => l.includes("pnpm install --frozen-lockfile"));
    expect(from).toBeGreaterThan(0);
    // The script's own opening lines, a download step's `cd /tmp`, then its repo step.
    const script = [...lines.slice(0, 3), "cd /tmp", ...lines.slice(from, to + 1)].join("\n");
    const res = bash(script, { ...env, PATH: `${path.join(tmpDir, "bin")}:${env.PATH}` });
    expect(res.status).toBe(0);
    expect(res.stdout).toContain(`pnpm install --frozen-lockfile in ${fs.realpathSync(tmpDir)}`);
  });

  it("names each failing provision block with its last error line, keeps going, and never fails the install", () => {
    writeFile(
      ".agents/context.md",
      "<!-- bkit:end -->\n" +
        block("fails-first", "false\necho fails-first-kept-going") +
        block("good", "echo good-ran") +
        block("fails-last", 'echo "pulling" >&2\necho "no docker CLI" >&2\nexit 3'),
    );
    const region = renderCloudContextFetchProvision(tmpDir);
    const closing = 'echo "done${BKIT_UNAVAILABLE:+ — UNAVAILABLE: $BKIT_UNAVAILABLE}"';
    const res = bash(`set -euo pipefail\n${region}\n${closing}`, {
      ...process.env,
      HOME: tmpDir,
      REPO_ROOT: tmpDir,
    });
    expect(res.status).toBe(0);
    expect(res.stderr).toContain("good-ran");
    // `false` stops its own block, even though the block's last command would succeed.
    expect(res.stderr).not.toContain("fails-first-kept-going");
    expect(res.stderr).toContain("provision 'fails-first' failed (non-blocking): exit 1");
    expect(res.stderr).toContain("provision 'fails-last' failed (non-blocking): no docker CLI");
    expect(res.stderr).not.toContain("'good' failed");
    expect(res.stderr).toContain("UNAVAILABLE in this environment: fails-first, fails-last.");
    expect(res.stdout).toBe("done — UNAVAILABLE: fails-first, fails-last\n");
    expect(read(".bkit/.unavailable")).toBe("fails-first: exit 1\nfails-last: no docker CLI\n");
  });

  it.each([
    ["Claude", writeClaudeCloudDoc, ".claude/bkit-cloud.md"],
    ["Codex", writeCodexCloudDoc, ".codex/bkit-cloud.md"],
    ["Antigravity", writeAntigravityCloudDoc, ".agents/plugins/bkit/bkit-cloud.md"],
  ])(
    "%s: the graphify template's recipe installs for a root and a non-root user",
    (_h, write, rel) => {
      const template = path.join(getTemplatesRoot(), "context", "bkit-graphify.md");
      writeFile(".agents/context.md", `<!-- bkit:end -->\n${fs.readFileSync(template, "utf-8")}`);
      write(tmpDir, { DEFAULT_BRANCH: "main", PROJECT_NAME: "p", REPO_SLUG: "o/p" });
      const region = renderCloudContextFetchProvision(tmpDir);
      expect(region).toContain("bkit_provision 'graphify' bkit_provision_1");
      expect(read(rel)).toContain(region);

      writeFile("bin/id", '#!/bin/sh\necho "$TEST_UID"\n', 0o755);
      writeFile("bin/uv", '#!/bin/sh\necho "uv dir=$UV_TOOL_DIR $1 $2"\n', 0o755);
      writeFile("bin/chmod", '#!/bin/sh\necho "chmod $*"\n', 0o755);
      const run = (uid: string) =>
        bash(`set -euo pipefail\n${region}`, {
          PATH: `${path.join(tmpDir, "bin")}:/usr/bin:/bin`,
          HOME: tmpDir,
          REPO_ROOT: tmpDir,
          TEST_UID: uid,
        });
      const user = run("1000");
      expect(user.status, user.stderr).toBe(0);
      expect(user.stderr).toBe("uv dir= tool install\n");
      expect(run("0").stderr).toBe(
        "uv dir=/opt/uv-tools tool install\nchmod -R a+rX /opt/uv-tools\n",
      );
      expect(fs.existsSync(path.join(tmpDir, ".bkit/.unavailable"))).toBe(false);
    },
  );

  it("writes no failure file without REPO_ROOT, and clears it when every block succeeds", () => {
    writeFile(".agents/context.md", "<!-- bkit:end -->\n" + block("bad", "exit 1"));
    const closing = 'echo "done${BKIT_UNAVAILABLE:+ — UNAVAILABLE: $BKIT_UNAVAILABLE}"';
    const noRoot = bash(
      `set -euo pipefail\n${renderCloudContextFetchProvision(tmpDir)}\n${closing}`,
      {
        ...process.env,
        HOME: tmpDir,
        REPO_ROOT: "",
      },
    );
    expect(noRoot.stdout).toBe("done — UNAVAILABLE: bad\n");
    expect(fs.existsSync(path.join(tmpDir, ".bkit/.unavailable"))).toBe(false);

    writeFile(".bkit/.unavailable", "bad: old\n");
    writeFile(".agents/context.md", "<!-- bkit:end -->\n" + block("good", "true"));
    const ok = bash(`set -euo pipefail\n${renderCloudContextFetchProvision(tmpDir)}\n${closing}`, {
      ...process.env,
      HOME: tmpDir,
      REPO_ROOT: tmpDir,
    });
    expect(ok.stdout).toBe("done\n");
    expect(fs.existsSync(path.join(tmpDir, ".bkit/.unavailable"))).toBe(false);
  });

  it("switches stop-on-error back on after the provision block", () => {
    writeFile(".agents/context.md", "<!-- bkit:end -->\n" + block("good", "echo good-ran"));
    const region = renderCloudContextFetchProvision(tmpDir);
    const res = bash(`set -euo pipefail\n${region}\nfalse\necho not-reached`, {
      ...process.env,
      HOME: tmpDir,
    });
    expect(res.status).not.toBe(0);
    expect(res.stdout).not.toContain("not-reached");
  });

  describe("Claude session hook: context-fetch provisioning", () => {
    const hook = path.resolve(
      path.dirname(new URL(import.meta.url).pathname),
      "../../../templates/.claude/hooks/bkit-cloud-bootstrap.sh",
    );
    const runHook = (
      contextMd: string,
      bkit = `#!/bin/bash\nexec "${requireTsx()}" "${bkitInstallPath}" "$@"\n`,
    ) => {
      writeFile(".agents/context.md", contextMd);
      writeFile("node_modules/.bin/bkit", bkit, 0o755);
      const {
        GH_TOKEN: _gh,
        GITHUB_TOKEN: _github,
        BKIT_GH_TOKEN: _bkit,
        GIT_DIR: _dir,
        GIT_WORK_TREE: _tree,
        GIT_INDEX_FILE: _index,
        ...env
      } = process.env;
      return spawnSync("bash", [hook], {
        cwd: tmpDir,
        encoding: "utf-8",
        input: "{}",
        timeout: 60_000,
        env: {
          ...env,
          HOME: tmpDir,
          CLAUDE_CODE_REMOTE: "true",
          CLAUDE_PROJECT_DIR: tmpDir,
          NODE_NO_WARNINGS: "1",
        },
      });
    };

    it(
      "runs every recipe through bkit context provision and tells the agent on stdout what failed",
      () => {
        const res = runHook(
          "<!-- bkit:end -->\n" +
            block("fails-first", "false\necho fails-first-kept-going") +
            block("good", "echo good-ran") +
            block("", 'echo "local Supabase unavailable: 3 GB free" >&2\nexit 3'),
        );
        expect(res.status).toBe(0);
        expect(res.stderr).toContain("good-ran");
        // `false` stops its own recipe, even though the recipe's last command would succeed.
        expect(res.stderr).not.toContain("fails-first-kept-going");
        expect(res.stderr).toContain("provision 'fails-first' failed (non-blocking): exit 1");
        expect(res.stderr).toContain(
          "provision '#3' failed (non-blocking): local Supabase unavailable",
        );
        expect(res.stderr).not.toContain("'good' failed");
        expect(res.stdout).toBe(
          "Cloud setup could not provide these in this session (setup failed; treat them as absent, do not retry the install):\n" +
            "fails-first: exit 1\n#3: local Supabase unavailable: 3 GB free\n",
        );
      },
      localLimit(90_000),
    );

    it(
      "prints nothing to stdout when every recipe succeeds",
      () => {
        writeFile(".bkit/.unavailable", "good: old\n");
        const res = runHook("<!-- bkit:end -->\n" + block("good", "echo good-ran"));
        expect(res.status).toBe(0);
        expect(res.stderr).toContain("good-ran");
        expect(res.stdout).toBe("");
        expect(fs.existsSync(path.join(tmpDir, ".bkit/.unavailable"))).toBe(false);
      },
      localLimit(90_000),
    );

    it("logs and carries on when the installed bkit has no provision verb", () => {
      const res = runHook("<!-- bkit:end -->\n" + block("good", "true"), "#!/bin/bash\nexit 2\n");
      expect(res.status).toBe(0);
      expect(res.stderr).toContain("bkit context provision did not run (non-blocking)");
      expect(res.stdout).toBe("");
    });
  });
});
