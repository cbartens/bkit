// T4 — five-surface egress fan-out parity.
//
// One derived set reaches five places that encode it differently. This asserts the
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
  BKIT_SHIPPED_NETWORK_HOSTS,
  renderCloudContextFetchProvision,
  writeCodexCloudDoc,
} from "./cloud-env";
import { BKIT_EGRESS_SOURCES } from "../shared/egress";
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

describe("T4 — the derived egress set reaches all five surfaces", () => {
  it.each(["github", "linear", "jira"] as const)(
    "--tracker=%s: cloud paste, hook allowlist, claude WebFetch and opencode bash globs all name it",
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
        // 1 — Claude cloud paste fence (apex + wildcard)
        expect(claudeCloud).toContain(`\n${probe}\n`);
        expect(claudeCloud).toContain(`\n*.${probe}\n`);

        // 2 — Cursor cloud paste fence (exact hosts, no wildcard)
        expect(cursorCloud).toContain(probe);
        expect(cursorCloud).not.toContain(`*.${probe}`);

        // 2b — Codex cloud paste fence (exact hosts, no wildcard)
        expect(codexCloud).toContain(probe);
        expect(codexCloud).not.toContain(`*.${probe}`);

        // 3 — .bkit/allowlist.json domains (every host's guardrails hook)
        expect(allowlist.domains).toContain(probe);

        // 4 — .claude/settings.json WebFetch grants
        expect(settings.permissions.allow).toContain(`WebFetch(domain:${probe})`);
      }

      // 5 — .opencode/opencode.json allows the fetch tool outright; the guard hook judges the host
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

      // Every shipped HOST reaches the Cursor surfaces, not just the probes.
      for (const host of BKIT_SHIPPED_NETWORK_HOSTS) {
        expect(cursorCloud, `${host} missing from .cursor/bkit-cloud.md`).toContain(host);
        expect(codexCloud, `${host} missing from .codex/bkit-cloud.md`).toContain(host);
      }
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

  const extractCodexAllowlistCheck = (): string => {
    writeCodexCloudDoc(tmpDir, { DEFAULT_BRANCH: "main", PROJECT_NAME: "p", REPO_SLUG: "o/p" });
    const doc = read(".codex/bkit-cloud.md");
    const script = String(/```bash\n(#!\/bin\/bash\n[\s\S]*?)```/.exec(doc)?.[1]);
    const lines = script.split("\n");
    const from = lines.findIndex((l) => l.includes(".bkit/allowlist.json"));
    const to = lines.findIndex((l) => l.startsWith('echo "cloud setup done:'));
    expect(from, "Codex install script has no .bkit/allowlist.json compare block").toBeGreaterThan(
      0,
    );
    expect(to).toBeGreaterThan(from);
    return ["set -euo pipefail", ...lines.slice(from, to), "echo carried-on"].join("\n");
  };

  const buildNoJqBin = (): string => {
    const noJqBin = path.join(tmpDir, "no-jq-bin");
    fs.mkdirSync(noJqBin, { recursive: true });
    for (const tool of ["bash", "sh"]) {
      const found = spawnSync("which", [tool], { encoding: "utf-8" }).stdout.trim();
      if (found) fs.symlinkSync(found, path.join(noJqBin, tool));
    }
    return noJqBin;
  };

  const withoutFingerprintEnv = (): NodeJS.ProcessEnv => {
    const { BKIT_CLOUD_ALLOWLIST_FINGERPRINT: _fp, ...env } = process.env;
    return env;
  };

  it("Codex Install script allowlist check warns once naming .codex/bkit-cloud.md for a differing variable", () => {
    const snippet = extractCodexAllowlistCheck();
    writeFile(
      ".bkit/allowlist.json",
      JSON.stringify({
        domains: ["github.com"],
        fingerprint: "11111111",
        widenedFingerprint: "abcd1234",
      }),
    );
    const baseEnv = withoutFingerprintEnv();

    const differing = bash(snippet, { ...baseEnv, BKIT_CLOUD_ALLOWLIST_FINGERPRINT: "deadbeef" });
    expect(differing.status).toBe(0);
    expect(differing.stdout).toBe("carried-on\n");
    expect(differing.stderr.trim().split("\n")).toHaveLength(1);
    expect(differing.stderr).toContain(".codex/bkit-cloud.md § Network access");
    expect(differing.stderr).toContain("deadbeef");
    expect(differing.stderr).toContain("abcd1234");

    const unset = bash(snippet, baseEnv);
    expect(unset.status).toBe(0);
    expect(unset.stdout).toBe("carried-on\n");
    expect(unset.stderr.trim().split("\n")).toHaveLength(1);
    expect(unset.stderr).toContain(".codex/bkit-cloud.md § Network access");
    expect(unset.stderr).toContain("BKIT_CLOUD_ALLOWLIST_FINGERPRINT");
    expect(unset.stderr).toContain("abcd1234");

    const malformed = bash(snippet, {
      ...baseEnv,
      BKIT_CLOUD_ALLOWLIST_FINGERPRINT: "not-hex-SECRET-value",
    });
    expect(malformed.status).toBe(0);
    expect(malformed.stdout).toBe("carried-on\n");
    expect(malformed.stderr.trim().split("\n")).toHaveLength(1);
    expect(malformed.stderr).toContain(".codex/bkit-cloud.md § Network access");
    expect(malformed.stderr).toContain("abcd1234");
    expect(malformed.stderr).not.toContain("not-hex-SECRET-value");
  });

  it("Codex Install script allowlist check is silent for a matching variable", () => {
    const snippet = extractCodexAllowlistCheck();
    const baseEnv = withoutFingerprintEnv();

    // Missing allowlist.json skips silently.
    const missing = bash(snippet, baseEnv);
    expect(missing.status).toBe(0);
    expect(missing.stdout).toBe("carried-on\n");
    expect(missing.stderr).toBe("");

    // Older install without widenedFingerprint skips silently.
    writeFile(
      ".bkit/allowlist.json",
      JSON.stringify({ domains: ["github.com"], fingerprint: "11111111" }),
    );
    const noField = bash(snippet, baseEnv);
    expect(noField.status).toBe(0);
    expect(noField.stdout).toBe("carried-on\n");
    expect(noField.stderr).toBe("");

    // Matching widenedFingerprint is silent.
    writeFile(
      ".bkit/allowlist.json",
      JSON.stringify({
        domains: ["github.com"],
        fingerprint: "11111111",
        widenedFingerprint: "abcd1234",
      }),
    );
    const matching = bash(snippet, { ...baseEnv, BKIT_CLOUD_ALLOWLIST_FINGERPRINT: "abcd1234" });
    expect(matching.status).toBe(0);
    expect(matching.stdout).toBe("carried-on\n");
    expect(matching.stderr).toBe("");

    // Missing jq skips with one line and carries on.
    const withoutJq = bash(snippet, { ...baseEnv, PATH: buildNoJqBin() });
    expect(withoutJq.status).toBe(0);
    expect(withoutJq.stdout).toBe("carried-on\n");
    expect(withoutJq.stderr.trim().split("\n")).toHaveLength(1);
    expect(withoutJq.stderr).toMatch(/jq/i);
    expect(withoutJq.stderr).toMatch(/skip/i);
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
      // A matching allowlist fingerprint keeps the fingerprint warnings, which also print on
      // stdout, out of these provisioning cases.
      writeFile(".bkit/allowlist.json", '{"domains":["example.com"],"fingerprint":"abcd1234"}\n');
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
          BKIT_CLOUD_ALLOWLIST_FINGERPRINT: "abcd1234",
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
