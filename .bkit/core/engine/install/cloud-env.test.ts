import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  UNAVAILABLE_RELPATH,
  parseEnvrc,
  parseDotenv,
  resolveConsumerPnpm,
  renderCorepackLine,
  resolveCloudEnvVars,
  renderCloudEnvBlock,
  renderCloudEnvNotes,
  renderCloudFinalCheck,
  extractContextFetchProvisionRecipes,
  renderCloudContextFetchProvision,
  renderCloudCacheBust,
  extractAllowedDomains,
  expandAllowedDomains,
  networkAllowlistBases,
  writeCursorCliPermissionsArtifact,
  extractMcpServers,
  resolveClaudeDerivedAllows,
  renderCloudNetworkAllowlist,
  resolveNetworkAllowlist,
  resolveWidenedNetworkAllowlist,
  cloudRepoPath,
  renderCloudWorkspaceTrust,
  cloudAutoModeEnvironment,
  renderCloudUserSettings,
  BKIT_SHIPPED_NETWORK_DOMAINS,
  BKIT_SHIPPED_NETWORK_HOSTS,
  deriveEgressEntries,
  proposeEgressBase,
  isIpLiteral,
  writeClaudeCloudDoc,
  extractCloudToolchainScript,
  renderCursorContextFetchProvision,
  renderCursorNetworkAllowlist,
  writeCursorCloudDoc,
  renderCodexNetworkAllowlist,
  writeCodexCloudDoc,
  writeAntigravityCloudDoc,
  ANTIGRAVITY_CLOUD_RELPATH,
  CLAUDE_CLOUD_RELPATH,
  CODEX_CLOUD_RELPATH,
  CURSOR_CLOUD_RELPATH,
  SESSION_HIJACK_KEYS,
  egressFingerprint,
} from "./cloud-env";
import {
  OPENCODE_PROVIDER_DEFAULTS,
  BKIT_EGRESS_SOURCES,
  MULTI_LABEL_SUFFIXES,
  MULTI_TENANT_APEXES,
  type OpencodeProvider,
} from "../shared/egress";
import { compareSemver } from "../shared/bkit-latest";
import { isOpencodeProvider } from "../render/models";
import { readTemplate } from "../render/parts";
import { parsePins } from "../commands/ci/pins";
import { ISSUE_TRACKERS } from "./manifest";
import { buildCursorShellDeny } from "./shell-permissions";
import type { TokenMap } from "./placeholders";

let tmpDir: string;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cloud-env-test-"));
});

afterEach(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

function write(rel: string, content: string): void {
  const abs = path.join(tmpDir, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, "utf-8");
}

/** Lines of the ```dotenv block under `### {heading}`, or null when the section is absent. */
function envSection(doc: string, heading: "Needed" | "Optional"): string[] | null {
  const section = doc.split(`### ${heading}\n`)[1]?.split(/\n#{2,3} /)[0];
  const block = /```dotenv\n([\s\S]*?)\n```/.exec(section ?? "");
  return block === null ? null : block[1].split("\n");
}

/** The `#!/bin/bash` script that a rendered doc asks the reader to paste. */
function setupScript(doc: string): string {
  return String(/```bash\n(#!\/bin\/bash\n[\s\S]*?)```/.exec(doc)?.[1]);
}

/** The steps `text` holds, ordered by first occurrence; equals `steps` when all are there in order. */
function stepsAsMet(text: string, steps: string[]): string[] {
  return steps
    .filter((step) => text.includes(step))
    .sort((x, y) => text.indexOf(x) - text.indexOf(y));
}

describe("parseEnvrc", () => {
  it("extracts dotenv targets in order, unsets (single + multi), and exports", () => {
    const { dotenvFiles, unsets, exports } = parseEnvrc(
      [
        "# a comment",
        "dotenv_if_exists .bkit/.env",
        "dotenv_if_exists apps/web/.env.local",
        "dotenv .env.plain",
        "unset UPSTASH_REDIS_REST_URL",
        "unset FOO BAR",
        'export DIRECT="hello world"',
        "PATH_add ./bin", // ignored — not a directive we follow
      ].join("\n"),
    );
    expect(dotenvFiles).toEqual([".bkit/.env", "apps/web/.env.local", ".env.plain"]);
    expect(unsets).toEqual(["UPSTASH_REDIS_REST_URL", "FOO", "BAR"]);
    expect(exports).toEqual([["DIRECT", "hello world"]]);
  });

  it("reads an export over several lines, drops a trailing comment and gives null for an open quote", () => {
    const { exports, unsets } = parseEnvrc(
      [
        'export PEM="a',
        "unset INSIDE",
        'b"',
        "export N=1 # one",
        'export OPEN="x',
        "unset FOO",
      ].join("\n"),
    );
    expect(exports).toEqual([
      ["PEM", "a\nunset INSIDE\nb"],
      ["N", "1"],
      ["OPEN", null],
    ]);
    expect(unsets).toEqual(["FOO"]);
  });
});

describe("parseDotenv", () => {
  it("parses KEY=value, honours quotes, export prefix, and '=' inside value", () => {
    const pairs = parseDotenv(
      [
        "# comment",
        "",
        "PLAIN=value",
        'QUOTED="with spaces"',
        "SINGLE='single'",
        "export EXPORTED=exp",
        "URL=postgres://u:p@host/db?a=b",
        "not a valid line",
      ].join("\n"),
    );
    expect(pairs).toEqual([
      ["PLAIN", "value"],
      ["QUOTED", "with spaces"],
      ["SINGLE", "single"],
      ["EXPORTED", "exp"],
      ["URL", "postgres://u:p@host/db?a=b"],
    ]);
  });

  it.each([
    [
      "a quoted value over several lines",
      'PEM="-----BEGIN\nabc==\n-----END"\nB=2',
      "-----BEGIN\nabc==\n-----END",
    ],
    ["single quotes over several lines", "PEM='{\n  \"a\": 1\n}' # json\nB=2", '{\n  "a": 1\n}'],
    ["Windows line endings", 'PEM="x\r\ny"\r\nB=2\r\n', "x\ny"],
    [
      "an escaped quote at the end of an inner line",
      'PEM="say \\"hi\\"\nmore"\nB=2',
      'say \\"hi\\"\nmore',
    ],
    ["a value that ends with a backslash", 'PEM="C:\\dir\\"\nB=2', "C:\\dir\\"],
    ["quotes inside the quotes", 'PEM="{"a":"b"}"\nB=2', '{"a":"b"}'],
    ["a comment after an unquoted value", "PEM=value # comment\nB=2", "value"],
    ["a comment in place of a value", "PEM= # fill in\nB=2", ""],
    ["a # with no space before it", "PEM=https://x/#frag\nB=2", "https://x/#frag"],
    ["a # inside quotes, then a comment", 'PEM="a # b" # say "hi"\nB=2', "a # b"],
  ])("reads %s", (_name, content, value) => {
    expect(parseDotenv(content)).toEqual([
      ["PEM", value],
      ["B", "2"],
    ]);
  });

  it("gives null for a quote that never closes, and reads the keys after it", () => {
    // `abc==` looks like a key, but it is the end of the unread value.
    expect(parseDotenv('PEM="-----BEGIN\nabc==\nB="x"\nC=\'it\nD=4')).toEqual([
      ["PEM", null],
      ["B", "x"],
      ["C", null],
      ["D", "4"],
    ]);
  });
});

describe("resolveConsumerPnpm / renderCorepackLine", () => {
  it("parses the full pnpm version from packageManager", () => {
    write("package.json", JSON.stringify({ name: "x", packageManager: "pnpm@10.34.3" }));
    expect(resolveConsumerPnpm(tmpDir)).toBe("10.34.3");
    expect(renderCorepackLine(tmpDir)).toBe(
      "corepack enable && corepack prepare pnpm@10.34.3 --activate",
    );
  });

  it("degrades to bare corepack enable when packageManager is absent", () => {
    write("package.json", JSON.stringify({ name: "x" }));
    expect(resolveConsumerPnpm(tmpDir)).toBe("");
    expect(renderCorepackLine(tmpDir)).toContain("corepack enable");
    expect(renderCorepackLine(tmpDir)).not.toContain("prepare pnpm@ ");
  });
});

describe("resolveCloudEnvVars", () => {
  it("follows .envrc: last-source wins, honours unsets, drops hijack + empty, flags placeholders", () => {
    write(
      ".envrc",
      [
        "dotenv_if_exists .bkit/.env",
        "dotenv_if_exists apps/web/.env.local",
        "unset UPSTASH_REDIS_REST_URL",
      ].join("\n"),
    );
    write(
      ".bkit/.env",
      [
        "BKIT_GH_TOKEN=from_bkit_env",
        "BKIT_ANTHROPIC_API_KEY=sk-should-be-dropped",
        "UPSTASH_REDIS_REST_URL=redis://dropped",
        "EMPTY_VAR=",
      ].join("\n"),
    );
    write("apps/web/.env.local", ["FOO=bar", "BKIT_GH_TOKEN=override_wins"].join("\n"));

    const res = resolveCloudEnvVars(tmpDir);
    const map = Object.fromEntries(res.included);

    expect(res.hasEnvrc).toBe(true);
    expect(res.sources).toEqual([".bkit/.env", "apps/web/.env.local"]);
    expect(map["FOO"]).toBe("bar");
    expect(map["BKIT_GH_TOKEN"]).toBe("override_wins"); // later source wins
    expect(res.unset).toContain("UPSTASH_REDIS_REST_URL");
    expect(map["UPSTASH_REDIS_REST_URL"]).toBeUndefined();
    expect(res.hijackDropped).toContain("BKIT_ANTHROPIC_API_KEY");
    expect(map["BKIT_ANTHROPIC_API_KEY"]).toBeUndefined();
    expect(res.emptySkipped).toContain("EMPTY_VAR");
    // BKIT_GH_TOKEN present → not a placeholder; no other baseline key.
    expect(res.placeholders).toEqual([]);
  });

  it("drops exactly the three documented session-hijack keys (docs/security.md)", () => {
    expect([...SESSION_HIJACK_KEYS]).toEqual([
      "ANTHROPIC_API_KEY",
      "BKIT_ANTHROPIC_API_KEY",
      "ANTHROPIC_AUTH_TOKEN",
    ]);
  });

  it.each(SESSION_HIJACK_KEYS)("never lets %s into the paste block", (key) => {
    write(".envrc", "dotenv_if_exists .bkit/.env");
    write(".bkit/.env", ["BKIT_GH_TOKEN=real", `${key}=sk-must-not-leak`].join("\n"));

    const res = resolveCloudEnvVars(tmpDir);
    const block = renderCloudEnvBlock("codex", res, "abcd1234");

    expect(res.hijackDropped).toContain(key);
    expect(res.included.map(([k]) => k)).not.toContain(key);
    expect(block).not.toContain(key);
    expect(block).not.toContain("sk-must-not-leak");
    expect(block).toContain("BKIT_GH_TOKEN=real");
  });

  it("never lets BKIT_OPENAI_API_KEY into the paste block", () => {
    write(".envrc", "dotenv_if_exists .bkit/.env");
    write(
      ".bkit/.env",
      ["BKIT_GH_TOKEN=real", "BKIT_OPENAI_API_KEY=sk-openai-must-not-leak"].join("\n"),
    );

    const res = resolveCloudEnvVars(tmpDir);
    const block = renderCloudEnvBlock("codex", res, "abcd1234");

    expect(res.included.map(([k]) => k)).not.toContain("BKIT_OPENAI_API_KEY");
    expect(block).not.toContain("BKIT_OPENAI_API_KEY");
    expect(block).not.toContain("sk-openai-must-not-leak");
    expect(block).toContain("BKIT_GH_TOKEN=real");
  });

  it("returns an empty resolution (the sole baseline placeholder) when no .envrc exists", () => {
    write("package.json", JSON.stringify({ name: "x" }));
    const res = resolveCloudEnvVars(tmpDir);
    expect(res.hasEnvrc).toBe(false);
    expect(res.included).toEqual([]);
    expect(res.placeholders).toEqual(["BKIT_GH_TOKEN"]);
  });
});

describe("renderCloudEnvBlock", () => {
  const tracker = (name: string) =>
    write("package.json", JSON.stringify({ name: "c", bkit: { tracker: { default: name } } }));

  it("splits needed from optional keys and opens with the network-list check value", () => {
    tracker("linear");
    write(".envrc", "dotenv_if_exists .bkit/.env");
    write(
      ".bkit/.env",
      [
        "APP_URL=https://x",
        "BKIT_JIRA_API_KEY=jira",
        "BKIT_LINEAR_API_KEY=lin",
        "BKIT_OTHER=o",
        "BKIT_GH_TOKEN=real",
      ].join("\n"),
    );
    const block = renderCloudEnvBlock("codex", resolveCloudEnvVars(tmpDir), "abcd1234");
    expect(envSection(block, "Needed")).toEqual([
      "BKIT_CLOUD_ALLOWLIST_FINGERPRINT=abcd1234",
      "NODE_USE_ENV_PROXY=1",
      "BKIT_GH_TOKEN=real",
      "BKIT_LINEAR_API_KEY=lin",
      "APP_URL=https://x",
    ]);
    expect(envSection(block, "Optional")).toEqual(["BKIT_JIRA_API_KEY=jira", "BKIT_OTHER=o"]);
  });

  it("carries the current check value once when an env file holds an old one", () => {
    write(".envrc", "dotenv_if_exists .bkit/.env");
    write(".bkit/.env", "BKIT_GH_TOKEN=real\nBKIT_CLOUD_ALLOWLIST_FINGERPRINT=00000000");
    const block = renderCloudEnvBlock("codex", resolveCloudEnvVars(tmpDir), "abcd1234");
    expect(block.match(/^BKIT_CLOUD_ALLOWLIST_FINGERPRINT=.*$/gm)).toEqual([
      "BKIT_CLOUD_ALLOWLIST_FINGERPRINT=abcd1234",
    ]);
  });

  it("emits a placeholder line for an absent baseline token, and no empty optional section", () => {
    write(".envrc", "dotenv_if_exists .bkit/.env");
    write(".bkit/.env", "APP_URL=https://x");
    const block = renderCloudEnvBlock("codex", resolveCloudEnvVars(tmpDir), "abcd1234");
    const lines = envSection(block, "Needed")!;
    expect(lines[2]).toMatch(/^BKIT_GH_TOKEN=<PAT/);
    expect(lines[3]).toBe("APP_URL=https://x");
    expect(lines).toHaveLength(4);
    expect(envSection(block, "Optional")).toBeNull();
  });

  it.each([
    ["claude", /Anyone who uses this environment can read the keys/],
    ["cursor", /only the person who runs the Cloud Agent can see a secret/],
    ["codex", /anyone who can start a task in this environment/],
    ["antigravity", /Code and commands that run in the environment can read/],
  ] as const)("%s: says the first check needs no keys and who can read them", (host, readers) => {
    const block = renderCloudEnvBlock(host, resolveCloudEnvVars(tmpDir), "abcd1234");
    const prose = block.replaceAll("\n", " ");
    expect(prose).toMatch(/first check[^.]*needs no keys/i);
    expect(prose).toMatch(readers);
  });

  it.each(["claude", "cursor", "antigravity"] as const)(
    "%s: carries no proxy switch, which only Codex needs",
    (host) => {
      const block = renderCloudEnvBlock(host, resolveCloudEnvVars(tmpDir), "abcd1234");
      expect(block).not.toContain("NODE_USE_ENV_PROXY");
    },
  );

  it("carries no check value for a host with no network list", () => {
    write(".envrc", "dotenv_if_exists .bkit/.env");
    write(".bkit/.env", "BKIT_GH_TOKEN=real\nBKIT_CLOUD_ALLOWLIST_FINGERPRINT=00000000");
    const block = renderCloudEnvBlock("antigravity", resolveCloudEnvVars(tmpDir), null);
    expect(envSection(block, "Needed")).toEqual(["BKIT_GH_TOKEN=real"]);
    expect(block).not.toContain("BKIT_CLOUD_ALLOWLIST_FINGERPRINT");
    expect(block).not.toContain("network list");
  });
});

describe("cloud env values that need care", () => {
  const PEM = "-----BEGIN KEY-----\nabc==\n-----END KEY-----";
  const HOSTS = ["claude", "cursor", "codex", "antigravity"] as const;

  function rendered(host: (typeof HOSTS)[number], env: string): { block: string; notes: string } {
    write(".envrc", "dotenv_if_exists .bkit/.env");
    write(".bkit/.env", `BKIT_GH_TOKEN=real\n${env}`);
    const res = resolveCloudEnvVars(tmpDir);
    return { block: renderCloudEnvBlock(host, res, null), notes: renderCloudEnvNotes(host, res) };
  }

  it("claude: carries a value over several lines in quotes", () => {
    const { block, notes } = rendered("claude", `APP_PEM='${PEM}'\nAFTER=1`);
    expect(block).toContain(`\nAPP_PEM="${PEM}"\nAFTER=1\n`);
    expect(notes).toContain("_3 vars resolved");
    expect(notes).not.toContain("APP_PEM");
  });

  it.each(["cursor", "codex", "antigravity"] as const)(
    "%s: leaves a value over several lines out and names the key",
    (host) => {
      const { block, notes } = rendered(host, `APP_PEM="${PEM}"\nAFTER=1`);
      expect(block).not.toContain("APP_PEM");
      expect(block).not.toContain("BEGIN KEY");
      expect(block).toContain("\nAFTER=1\n");
      expect(notes).toContain("_2 vars resolved");
      expect(notes).toMatch(/^- \*\*Left out[^\n]*`APP_PEM`/m);
      expect(notes).not.toContain("BEGIN KEY");
    },
  );

  it.each(HOSTS)("%s: leaves an unclosed quote out and names the key, never its value", (host) => {
    const { block, notes } = rendered(host, 'APP_PEM="-----BEGIN\nc2VjcmV0==\nAFTER=1');
    expect(block).not.toContain("APP_PEM");
    expect(block).toContain("\nAFTER=1\n");
    expect(notes).toContain("_2 vars resolved");
    expect(notes).toMatch(/^- \*\*Left out[^\n]*quote[^\n]*`APP_PEM`/m);
    expect(block + notes).not.toContain("c2VjcmV0");
    expect(block + notes).not.toContain("-----BEGIN");
  });

  it.each(HOSTS)("%s: quotes a value that a reader would cut or strip, and no other", (host) => {
    const { block } = rendered(
      host,
      [
        'HASH="a # b"',
        "FRAGMENT=https://x/#top",
        "PADDED=' x '",
        `INNER='"x"'`,
        `BOTH='say "hi" #1'`,
        'JSON=\'{"a":"b c"}\'',
        "PLAIN=x y",
      ].join("\n"),
    );
    expect(envSection(block, "Needed")!.filter((l) => !/^(BKIT_|NODE_)/.test(l))).toEqual([
      'HASH="a # b"',
      'FRAGMENT="https://x/#top"',
      'PADDED=" x "',
      `INNER='"x"'`,
      `BOTH='say "hi" #1'`,
      'JSON={"a":"b c"}',
      "PLAIN=x y",
    ]);
  });

  it("leaves out a value that no quotes can carry, and names the key", () => {
    const { block, notes } = rendered("claude", `ODD="it's \"x\" # y"`);
    expect(block).not.toContain("ODD");
    expect(notes).toMatch(/^- \*\*Left out[^\n]*`ODD`/m);
  });

  it("uses a later source over an unclosed quote, and an unclosed quote over an earlier source", () => {
    write(".envrc", "dotenv .env.a\ndotenv .env.b\nunset GONE");
    write(".env.a", 'A="open\nB=old\nGONE="open');
    write(".env.b", 'A=new\nB="open');
    const res = resolveCloudEnvVars(tmpDir);
    expect(res.included).toEqual([["A", "new"]]);
    expect(res.unclosedSkipped).toEqual(["B"]);
    expect(res.unset).toEqual(["GONE"]);
  });
});

describe("renderCloudEnvNotes", () => {
  it("summarises dropped/unset/empty/placeholder categories", () => {
    write(".envrc", ["dotenv_if_exists .bkit/.env", "unset SECRET_DROP"].join("\n"));
    write(
      ".bkit/.env",
      ["BKIT_GH_TOKEN=x", "BKIT_ANTHROPIC_API_KEY=y", "SECRET_DROP=z", "EMPTY="].join("\n"),
    );
    const notes = renderCloudEnvNotes("claude", resolveCloudEnvVars(tmpDir));
    expect(notes).toContain("resolved");
    expect(notes).toContain("SECRET_DROP");
    expect(notes).toContain("BKIT_ANTHROPIC_API_KEY");
    expect(notes).toContain("EMPTY");
  });

  it("names the configured tracker's key when no env file sets it", () => {
    write("package.json", JSON.stringify({ name: "x", bkit: { tracker: { default: "jira" } } }));
    const missing = /\*\*Needed but not found:\*\* `BKIT_JIRA_API_KEY`/;
    expect(renderCloudEnvNotes("claude", resolveCloudEnvVars(tmpDir))).toMatch(missing);
    write(".envrc", "dotenv_if_exists .bkit/.env");
    write(".bkit/.env", "BKIT_GH_TOKEN=x");
    expect(renderCloudEnvNotes("claude", resolveCloudEnvVars(tmpDir))).toMatch(missing);
    write(".bkit/.env", "BKIT_GH_TOKEN=x\nBKIT_JIRA_API_KEY=y");
    expect(renderCloudEnvNotes("claude", resolveCloudEnvVars(tmpDir))).not.toMatch(missing);
  });

  it("emits a no-.envrc message when none exists", () => {
    write("package.json", JSON.stringify({ name: "x" }));
    const notes = renderCloudEnvNotes("claude", resolveCloudEnvVars(tmpDir));
    expect(notes).toContain("No `.envrc` found");
    expect(notes).toContain("Copy `.bkit/templates/.envrc` to the repo root");
    expect(notes).not.toContain("seeds one");
  });
});

// The generated .claude/bkit-cloud.md template carries the sentinels the module
// substitutes at install/upgrade time.
describe("template generation sentinels", () => {
  const pkgRoot = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "..",
    "..",
    "..",
    "..",
  );
  const template = fs.readFileSync(
    path.join(pkgRoot, ".bkit", "shared", ".claude", "bkit-cloud.md"),
    "utf-8",
  );

  it("template carries the generation sentinels the module substitutes", () => {
    expect(template).toContain("@@CLOUD_CACHE_BUST@@");
    expect(template).toContain("@@CLOUD_NETWORK_ALLOWLIST@@");
    expect(template).toContain("@@CLOUD_ENV_VARS@@");
    expect(template).toContain("@@CLOUD_ENV_NOTES@@");
    expect(template).toContain("@@CLOUD_COREPACK@@");
    expect(template).toContain("@@CLOUD_CONTEXT_FETCH_PROVISION@@");
    expect(template).toContain("@@CLOUD_WORKSPACE_TRUST@@");
    expect(template).toContain("@@CLOUD_USER_SETTINGS@@");
    expect(template).toContain("{{PROJECT_NAME}}");
  });

  it("trust + user-settings sentinels sit AFTER the jq install (both regions need jq)", () => {
    const jqIdx = template.indexOf('install -m 0755 jq-linux-amd64 "$TOOLS_PREFIX/bin/jq"');
    expect(jqIdx).toBeGreaterThan(-1);
    expect(template.indexOf("@@CLOUD_WORKSPACE_TRUST@@")).toBeGreaterThan(jqIdx);
    expect(template.indexOf("@@CLOUD_USER_SETTINGS@@")).toBeGreaterThan(jqIdx);
  });

  it("cache-bust sentinel sits at the top of the setup script (after the shebang)", () => {
    expect(template).toContain("#!/bin/bash\n@@CLOUD_CACHE_BUST@@\n");
  });

  it("installs the pinned Node onto PATH before corepack runs", () => {
    const extractIdx = template.indexOf(
      'tar -xJf "node-v${NODE_VERSION}-linux-x64.tar.xz" -C "$TOOLS_PREFIX" --strip-components=1',
    );
    const pathIdx = template.indexOf('export PATH="$TOOLS_PREFIX/bin:$PATH"');
    expect(extractIdx).toBeGreaterThan(-1);
    expect(template).toContain(
      'echo "${NODE_SHA256}  node-v${NODE_VERSION}-linux-x64.tar.xz" | sha256sum -c -',
    );
    expect(pathIdx).toBeGreaterThan(extractIdx);
    expect(template.indexOf("@@CLOUD_COREPACK@@")).toBeGreaterThan(pathIdx);
  });

  it("pins a Node version that satisfies the full package.json engines.node floor", () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(pkgRoot, "package.json"), "utf-8")) as {
      engines: { node: string };
    };
    // A floor that names only a major would admit the releases below the full version.
    const floor = /^>=(\d+\.\d+\.\d+)$/.exec(pkg.engines.node)?.[1];
    expect(floor, `engines.node ${pkg.engines.node} names a full version`).toBeDefined();
    const nodeVersion = pins(template).get("NODE_VERSION");
    expect(nodeVersion).toBeDefined();
    expect([0, 1]).toContain(compareSemver(nodeVersion!, floor!));
  });

  it("pairs every download *_VERSION with a *_SHA256", () => {
    const dockerfile = fs.readFileSync(
      path.join(pkgRoot, ".bkit", "templates", ".cursor", "Dockerfile"),
      "utf-8",
    );
    for (const [name, text] of [
      ["bkit-cloud.md", template],
      ["Dockerfile", dockerfile],
    ]) {
      const downloads = parsePins(text).filter((p) => p.url !== null);
      expect(downloads.length, name).toBeGreaterThanOrEqual(3);
      expect(
        parsePins(text).filter((p) => p.problem !== null),
        name,
      ).toEqual([]);
    }
    const versionOnly = 'JQ_VERSION="1.8.2"\ncurl -fsSLO "https://e.test/jq-${JQ_VERSION}/jq"';
    expect(parsePins(versionOnly).map((p) => p.problem)).toEqual(["missing-sha256"]);
  });

  it("shares every version + sha256 pin with the Cursor Dockerfile template", () => {
    const dockerfile = fs.readFileSync(
      path.join(pkgRoot, ".bkit", "templates", ".cursor", "Dockerfile"),
      "utf-8",
    );
    const script = pins(template);
    const docker = pins(dockerfile);
    const shared = [...script.keys()].filter((key) => docker.has(key));
    expect(shared).toEqual(expect.arrayContaining(["NODE_SHA256", "GH_SHA256", "VALE_SHA256"]));
    for (const key of shared) expect(script.get(key), key).toBe(docker.get(key));
  });

  it("puts a renovate comment directly above every *_VERSION pin", () => {
    const lines = template.split("\n");
    const versionLines = lines
      .map((l, i) => [l, i] as const)
      .filter(([l]) => /^[A-Z]+_VERSION=/.test(l));
    expect(versionLines.length).toBeGreaterThanOrEqual(4);
    for (const [l, i] of versionLines) {
      expect(lines[i - 1], l).toMatch(/^# renovate: datasource=\S+ depName=\S+/);
    }
  });
});

/** `NAME_VERSION` / `NAME_SHA256` assignments, keyed by variable name. */
function pins(text: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const p of parsePins(text)) {
    if (p.version !== null) out.set(`${p.tool}_VERSION`, p.version);
    if (p.sha256 !== null) out.set(`${p.tool}_SHA256`, p.sha256);
  }
  return out;
}

describe("extractContextFetchProvisionRecipes / renderCloudContextFetchProvision", () => {
  const MANAGED =
    "<!-- bkit:start -->\n# Config\n\n" +
    // A provision block INSIDE the managed block must be ignored (never run).
    "<!-- context-fetch:provision vercel -->\n```bash\ncommand -v vercel || pnpm add -g vercel\n```\n<!-- context-fetch:end -->\n\n" +
    "<!-- bkit:end -->\n";

  it("returns [] when .agents/context.md is absent", () => {
    expect(extractContextFetchProvisionRecipes(tmpDir)).toEqual([]);
    expect(renderCloudContextFetchProvision(tmpDir)).toBe("");
  });

  it("ignores provision blocks inside the managed block (only consumer-section counts)", () => {
    write(".agents/context.md", MANAGED);
    expect(extractContextFetchProvisionRecipes(tmpDir)).toEqual([]);
    expect(renderCloudContextFetchProvision(tmpDir)).toBe("");
  });

  it("extracts the bash body of each consumer-section provision block", () => {
    write(
      ".agents/context.md",
      MANAGED +
        "## Enabled\n\n" +
        "<!-- context-fetch:provision vercel -->\n```bash\ncommand -v vercel >/dev/null 2>&1 || pnpm add -g vercel\n```\n<!-- context-fetch:end -->\n\n" +
        "<!-- context-fetch:provision supabase -->\n```bash\ncommand -v supabase >/dev/null 2>&1 || pnpm add -g supabase\n```\n<!-- context-fetch:end -->\n",
    );
    const recipes = extractContextFetchProvisionRecipes(tmpDir);
    expect(recipes).toEqual([
      "command -v vercel >/dev/null 2>&1 || pnpm add -g vercel",
      "command -v supabase >/dev/null 2>&1 || pnpm add -g supabase",
    ]);
    const rendered = renderCloudContextFetchProvision(tmpDir);
    expect(rendered).toContain("pnpm add -g vercel");
    expect(rendered).toContain("pnpm add -g supabase");
    expect(rendered).toContain("context-fetch provision recipes (from .agents/context.md)");
    // pnpm's global-bin dir must be on PATH before any `pnpm add -g` recipe, else it
    // aborts the setup script ("global bin directory … is not in PATH").
    expect(rendered).toContain('export PNPM_HOME="${PNPM_HOME:-$HOME/.local/share/pnpm}"');
    expect(rendered).toContain('export PATH="$PNPM_HOME:$PNPM_HOME/bin:$PATH"');
    // The PATH export must come BEFORE the first pnpm-add recipe.
    expect(rendered.indexOf("PNPM_HOME")).toBeLessThan(rendered.indexOf("pnpm add -g"));
    // Each recipe runs through the one runner, by its block name, with the script's
    // errexit off around them; the closing line reads $BKIT_UNAVAILABLE.
    expect(rendered.indexOf("set +e")).toBeLessThan(rendered.indexOf("pnpm add -g"));
    expect(rendered.match(/^bkit_provision\(\) \{$/gm)).toHaveLength(1);
    expect(rendered).toContain("bkit_provision 'vercel' bkit_provision_1");
    expect(rendered).toContain("bkit_provision 'supabase' bkit_provision_2");
    expect(rendered).toContain('BKIT_UNAVAILABLE=""');
    expect(rendered).toContain(`$REPO_ROOT/${UNAVAILABLE_RELPATH}`);
    expect(rendered.trimEnd().endsWith("\nset -e")).toBe(true);
  });

  it("names an unnamed provision block by its position", () => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- context-fetch:provision -->\n```bash\necho hi\n```\n<!-- context-fetch:end -->\n",
    );
    expect(renderCloudContextFetchProvision(tmpDir)).toContain(
      "bkit_provision '#1' bkit_provision_1",
    );
  });

  it("does not treat a fetch (context-fetch:start) block as a provision recipe", () => {
    write(
      ".agents/context.md",
      MANAGED +
        "## Enabled\n\n" +
        "<!-- context-fetch:start vercel -->\n```bash\nvercel logs --json\n```\n<!-- context-fetch:end -->\n",
    );
    expect(extractContextFetchProvisionRecipes(tmpDir)).toEqual([]);
  });
});

describe("renderCloudCacheBust", () => {
  it("starts the counter at 1 when no prior doc exists", () => {
    expect(renderCloudCacheBust(tmpDir, "2026-07-14")).toBe("# cache-bust 2026-07-14-1");
  });

  it("increments the counter when the prior doc has today's date", () => {
    write(".claude/bkit-cloud.md", "#!/bin/bash\n# cache-bust 2026-07-14-1\nset -euo pipefail\n");
    expect(renderCloudCacheBust(tmpDir, "2026-07-14")).toBe("# cache-bust 2026-07-14-2");
  });

  it("resets the counter to 1 when the prior doc is from an earlier date", () => {
    write(".claude/bkit-cloud.md", "#!/bin/bash\n# cache-bust 2026-07-13-5\nset -euo pipefail\n");
    expect(renderCloudCacheBust(tmpDir, "2026-07-14")).toBe("# cache-bust 2026-07-14-1");
  });

  it("starts at 1 when the prior doc has no cache-bust line (pre-feature doc)", () => {
    write(".claude/bkit-cloud.md", "#!/bin/bash\nset -euo pipefail\n");
    expect(renderCloudCacheBust(tmpDir, "2026-07-14")).toBe("# cache-bust 2026-07-14-1");
  });
});

describe("writeClaudeCloudDoc — end-to-end render (real template)", () => {
  const TOKENS: TokenMap = {
    DEFAULT_BRANCH: "main",
    PROJECT_NAME: "test-repo",
    REPO_SLUG: "acme/test-repo",
  };

  it("emits a cache-bust line and leaves NO unreplaced @@CLOUD_ sentinels", () => {
    expect(writeClaudeCloudDoc(tmpDir, TOKENS)).toBe(true);
    const out = fs.readFileSync(path.join(tmpDir, ".claude", "bkit-cloud.md"), "utf-8");
    // Cache-bust comment sits directly after the shebang, dated today, counter 1.
    expect(out).toMatch(/#!\/bin\/bash\n# cache-bust \d{4}-\d{2}-\d{2}-1\nset -euo pipefail\n/);
    // No sentinel leaks into the shipped paste doc.
    expect(out).not.toMatch(/@@CLOUD_/);
  });

  it("advances the counter on a same-day regeneration", () => {
    writeClaudeCloudDoc(tmpDir, TOKENS);
    writeClaudeCloudDoc(tmpDir, TOKENS);
    const out = fs.readFileSync(path.join(tmpDir, ".claude", "bkit-cloud.md"), "utf-8");
    expect(out).toMatch(/# cache-bust \d{4}-\d{2}-\d{2}-2\n/);
  });

  it("lists the shipped hosts when no allowed-domains are declared", () => {
    writeClaudeCloudDoc(tmpDir, TOKENS);
    const out = fs.readFileSync(path.join(tmpDir, ".claude", "bkit-cloud.md"), "utf-8");
    // The checkbox keeps PyPI, crates.io, the Go proxy and the cloud SDK hosts reachable,
    // so the zero-declared path names it too.
    expect(out).toContain("**Allow package managers**");
    expect(out).toContain("githubcopilot.com");
  });

  it("adds the declared allowed-domains to the list", () => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n## Cloud\n\n" +
        "<!-- allowed-domains:start -->\nsentry.io\n*.vercel.com\n<!-- allowed-domains:end -->\n",
    );
    writeClaudeCloudDoc(tmpDir, TOKENS);
    const out = fs.readFileSync(path.join(tmpDir, ".claude", "bkit-cloud.md"), "utf-8");
    expect(out).toContain("Choose **Limited**");
    expect(out).toContain("**Allow package managers**");
    expect(out).toMatch(/sentry\.io\n\*\.sentry\.io/);
    expect(out).toMatch(/vercel\.com\n\*\.vercel\.com/);
  });
});

describe("extractAllowedDomains / expandAllowedDomains / renderCloudNetworkAllowlist", () => {
  it("returns [] when context.md is absent or has no allowed-domains block", () => {
    expect(extractAllowedDomains(tmpDir)).toEqual([]);
    write(".agents/context.md", "<!-- bkit:end -->\nno domains here\n");
    expect(extractAllowedDomains(tmpDir)).toEqual([]);
  });

  it("extracts declared domains, ignoring comments/blank/marker lines", () => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n" +
        "<!-- allowed-domains:start -->\n# a comment\nsentry.io\n\n  supabase.com  \n<!-- allowed-domains:end -->\n",
    );
    expect(extractAllowedDomains(tmpDir)).toEqual(["sentry.io", "supabase.com"]);
  });

  it("only reads blocks BELOW bkit:end (managed-section examples ignored)", () => {
    write(
      ".agents/context.md",
      "<!-- allowed-domains:start -->\nexample.com\n<!-- allowed-domains:end -->\n" +
        "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nreal.com\n<!-- allowed-domains:end -->\n",
    );
    expect(extractAllowedDomains(tmpDir)).toEqual(["real.com"]);
  });

  it("expands each domain to apex + wildcard, normalising a leading *., deduped/sorted", () => {
    expect(expandAllowedDomains(["inngest.com", "*.sentry.io", "inngest.com"])).toEqual([
      "inngest.com",
      "*.inngest.com",
      "sentry.io",
      "*.sentry.io",
    ]);
  });

  it("networkAllowlistBases collapses wildcards to apex, dedupes, and sorts", () => {
    expect(
      networkAllowlistBases(["*.sentry.io", "inngest.com", "*.inngest.com", "sentry.io"]),
    ).toEqual(["inngest.com", "sentry.io"]);
  });

  it("networkAllowlistBases drops empty/whitespace entries and trims", () => {
    expect(networkAllowlistBases(["  npmjs.com  ", "", "   ", "*.openrouter.ai"])).toEqual([
      "npmjs.com",
      "openrouter.ai",
    ]);
  });

  it("networkAllowlistBases returns [] for an empty input", () => {
    expect(networkAllowlistBases([])).toEqual([]);
  });

  it("names the current network levels, with a pointer when nothing is declared", () => {
    const out = renderCloudNetworkAllowlist(tmpDir);
    expect(out).toContain("Choose **Limited**");
    expect(out).toContain("**Allowed domains**");
    expect(out).toContain("**Full**");
    expect(out).not.toMatch(/\*\*(Custom|Trusted)\*\*|Also include default/);
    expect(out).toContain("No `allowed-domains` block is declared");
    expect(out).toContain("```text");
  });

  it("renderCloudNetworkAllowlist names the .bkit/allowlist.json fingerprint and the BKIT_CLOUD_ALLOWLIST_FINGERPRINT step", () => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nexample.invalid\n<!-- allowed-domains:end -->\n",
    );
    const stamp = egressFingerprint(resolveNetworkAllowlist(tmpDir));
    const out = renderCloudNetworkAllowlist(tmpDir);
    expect(out).toContain("Allowlist fingerprint `" + stamp + "`");
    expect(out).toContain("BKIT_CLOUD_ALLOWLIST_FINGERPRINT");
    expect(out).toContain("operator");
    expect(out).toContain("unverified");
    expect(out).not.toContain("Derived set fingerprint");
    // the stamp covers the consumer union: it differs from the derived-set stamp
    expect(stamp).not.toBe(egressFingerprint());
  });

  it("resolveNetworkAllowlist stays stack-agnostic until consumer declares domains", () => {
    expect(BKIT_SHIPPED_NETWORK_DOMAINS).not.toContain("vercel.com");
    expect(BKIT_SHIPPED_NETWORK_DOMAINS).not.toContain("supabase.com");
    expect(resolveNetworkAllowlist(tmpDir)).not.toContain("vercel.com");
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nvercel.com\n<!-- allowed-domains:end -->\n",
    );
    expect(resolveNetworkAllowlist(tmpDir)).toContain("vercel.com");
    expect(resolveNetworkAllowlist(tmpDir)).toContain("*.vercel.com");
  });
});

// ---------------------------------------------------------------------------
// Cursor Background Agents — the twin of `.claude/bkit-cloud.md`. Same `.envrc`-following
// resolver, a Cursor-specific env-var policy, and a doc that carries no setup-script
// mechanics (the toolchain lives in `.cursor/Dockerfile` + `environment.json`).
// ---------------------------------------------------------------------------

describe("cloudRepoPath / renderCloudWorkspaceTrust", () => {
  it("bakes the container clone path from the repo directory name", () => {
    expect(cloudRepoPath("/Users/someone/code/my-repo")).toBe("/home/user/my-repo");
    expect(cloudRepoPath("/Users/someone/code/my-repo/")).toBe("/home/user/my-repo");
  });

  it("merges the trust key rather than clobbering an existing .claude.json", () => {
    const out = renderCloudWorkspaceTrust("/x/demo-repo");
    // Seeds only when absent, then edits through jq — never `printf > file` over a
    // populated config (Claude Code stores its own state alongside the key).
    expect(out).toContain('[ -f "$CLAUDE_JSON" ] || printf \'{}\' > "$CLAUDE_JSON"');
    expect(out).toContain(".projects[$p].hasTrustDialogAccepted = true");
    expect(out).toContain("--arg p '/home/user/demo-repo'");
    expect(out).toContain('mv "$CLAUDE_JSON.tmp" "$CLAUDE_JSON"');
  });

  it("honours CLAUDE_CONFIG_DIR, falling back to $HOME", () => {
    expect(renderCloudWorkspaceTrust("/x/r")).toContain(
      'CLAUDE_JSON="${CLAUDE_CONFIG_DIR:-$HOME}/.claude.json"',
    );
  });
});

describe("cloudAutoModeEnvironment / renderCloudUserSettings", () => {
  it("ALWAYS emits $defaults first — omitting it discards every built-in trust slot", () => {
    const bare = cloudAutoModeEnvironment(tmpDir);
    expect(bare[0]).toBe("$defaults");
    write(".agents/context.md", "<!-- bkit:end -->\n");
    expect(cloudAutoModeEnvironment(tmpDir)[0]).toBe("$defaults");
  });

  it("names the sandbox in a Host containment entry (default assumes an open-internet dev box)", () => {
    const entries = cloudAutoModeEnvironment(tmpDir);
    expect(entries.some((e) => e.startsWith("Host containment:"))).toBe(true);
  });

  it("lists every allowlist host exactly once, from the same resolver the other consumers use", () => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n" +
        "<!-- allowed-domains:start -->\nexample.com\nlogs.example.net\n<!-- allowed-domains:end -->\n",
    );
    const domains = cloudAutoModeEnvironment(tmpDir).find((e) =>
      e.startsWith("Trusted internal domains:"),
    );
    expect(domains).toBeDefined();
    for (const host of networkAllowlistBases(resolveNetworkAllowlist(tmpDir))) {
      expect(domains!.split(host).length - 1).toBe(1);
    }
    // Apex-only: the `*.` wildcard forms are an egress-allowlist concern, not prose
    // the classifier reads.
    expect(domains).not.toContain("*.");
  });

  it("seeds with //= so a consumer's own autoMode.environment is never overwritten", () => {
    const out = renderCloudUserSettings(tmpDir);
    expect(out).toContain(".autoMode.environment //= $e");
    expect(out).not.toContain(".autoMode.environment = $e");
    expect(out).toContain('CLAUDE_SETTINGS="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/settings.json"');
  });

  it("embeds the environment list as valid JSON inside single quotes", () => {
    const out = renderCloudUserSettings(tmpDir);
    const m = out.match(/--argjson e '(.*?)' /);
    expect(m).not.toBeNull();
    const parsed = JSON.parse(m![1]) as string[];
    expect(parsed).toEqual(cloudAutoModeEnvironment(tmpDir));
    // A `'` in an entry would terminate the shell quoting and corrupt the script.
    expect(m![1]).not.toContain("'");
  });
});

describe("cloud setup scripts — the closing line names failed provision recipes", () => {
  const TOKENS: TokenMap = { DEFAULT_BRANCH: "main", PROJECT_NAME: "p", REPO_SLUG: "o/p" };

  it.each([
    [CLAUDE_CLOUD_RELPATH, writeClaudeCloudDoc],
    [CODEX_CLOUD_RELPATH, writeCodexCloudDoc],
    [ANTIGRAVITY_CLOUD_RELPATH, writeAntigravityCloudDoc],
  ] as const)("%s: closes with $BKIT_UNAVAILABLE, after the recipes run", (rel, render) => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- context-fetch:provision db -->\n```bash\ntrue\n```\n<!-- context-fetch:end -->\n",
    );
    render(tmpDir, TOKENS);
    const doc = fs.readFileSync(path.join(tmpDir, rel), "utf-8");
    const closing = doc.indexOf('echo "cloud setup done: ');
    expect(closing).toBeGreaterThan(doc.indexOf("bkit_provision 'db' bkit_provision_1"));
    expect(doc.slice(closing).split("\n")[0]).toContain(
      "${BKIT_UNAVAILABLE:+ — UNAVAILABLE: $BKIT_UNAVAILABLE",
    );
  });
});

describe("cloud docs — the parts every host shares", () => {
  const TOKENS: TokenMap = {
    DEFAULT_BRANCH: "main",
    PROJECT_NAME: "test-repo",
    REPO_SLUG: "acme/test-repo",
  };
  const docs = [
    ["claude", CLAUDE_CLOUD_RELPATH, writeClaudeCloudDoc],
    ["cursor", CURSOR_CLOUD_RELPATH, writeCursorCloudDoc],
    ["codex", CODEX_CLOUD_RELPATH, writeCodexCloudDoc],
    ["antigravity", ANTIGRAVITY_CLOUD_RELPATH, writeAntigravityCloudDoc],
  ] as const;

  const rendered = (rel: string, render: (cwd: string, tokens: TokenMap) => boolean): string => {
    expect(render(tmpDir, TOKENS)).toBe(true);
    return fs.readFileSync(path.join(tmpDir, rel), "utf-8");
  };

  /** The lines that are not keys, which open a host's Needed block; Antigravity has none. */
  const stampLines = (host: (typeof docs)[number][0]): string[] => {
    if (host === "antigravity") return [];
    const list = host === "claude" ? resolveNetworkAllowlist : resolveWidenedNetworkAllowlist;
    const stamp = `BKIT_CLOUD_ALLOWLIST_FINGERPRINT=${egressFingerprint(list(tmpDir))}`;
    return host === "codex" ? [stamp, "NODE_USE_ENV_PROXY=1"] : [stamp];
  };

  it.each(docs)(
    "%s: splits needed from optional keys and carries the network-list check value",
    (host, rel, render) => {
      write(
        ".agents/context.md",
        "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nnew-app.example\n<!-- allowed-domains:end -->\n",
      );
      write(".envrc", "dotenv_if_exists .bkit/.env");
      write(
        ".bkit/.env",
        "BKIT_GH_TOKEN=real\nBKIT_LINEAR_API_KEY=lin\nBKIT_JIRA_API_KEY=jira\nAPP_KEY=app\n",
      );
      const trackerKeys: Record<(typeof ISSUE_TRACKERS)[number], string[]> = {
        github: [],
        linear: ["BKIT_LINEAR_API_KEY=lin"],
        jira: ["BKIT_JIRA_API_KEY=jira"],
        none: [],
      };
      for (const tracker of ISSUE_TRACKERS) {
        write(
          "package.json",
          JSON.stringify({ name: "c", bkit: { tracker: { default: tracker } } }),
        );
        const doc = rendered(rel, render);
        const own = trackerKeys[tracker];
        expect(envSection(doc, "Needed"), tracker).toEqual([
          ...stampLines(host),
          "BKIT_GH_TOKEN=real",
          ...own,
          "APP_KEY=app",
        ]);
        expect(envSection(doc, "Optional"), tracker).toEqual(
          Object.values(trackerKeys)
            .flat()
            .filter((line) => !own.includes(line)),
        );
      }
    },
  );

  it.each(docs)(
    "%s: only BKIT_GH_TOKEN gets a placeholder, no tracker key",
    (host, rel, render) => {
      write(
        "package.json",
        JSON.stringify({ name: "c", bkit: { tracker: { default: "linear" } } }),
      );
      const names = (lines: string[]): string[] => lines.map((l) => l.split("=")[0]!);
      expect(names(envSection(rendered(rel, render), "Needed")!)).toEqual([
        ...names(stampLines(host)),
        "BKIT_GH_TOKEN",
      ]);
    },
  );

  it.each(docs)("%s: carries the shared final check", (host, rel, render) => {
    write("package.json", JSON.stringify({ name: "c", packageManager: "pnpm@10.34.3" }));
    expect(rendered(rel, render)).toContain(renderCloudFinalCheck(host, tmpDir));
  });

  it.each(docs)(
    "%s: is chmod 600, sentinel-free and names no tool version by hand",
    (_host, rel, render) => {
      const doc = rendered(rel, render);
      expect(fs.statSync(path.join(tmpDir, rel)).mode & 0o777).toBe(0o600);
      expect(doc).not.toMatch(/@@[A-Z_]+@@|\{\{[A-Z_]+\}\}/);
      const template = fs.readFileSync(
        path.join(import.meta.dirname, "../../../shared", rel),
        "utf-8",
      );
      const prose = template.replace(/^# bkit-toolchain:start$[\s\S]*?^# bkit-toolchain:end$/m, "");
      const versions = [...pins(extractCloudToolchainScript())]
        .filter(([key]) => key.endsWith("_VERSION"))
        .map(([, version]) => version);
      expect(versions.length).toBeGreaterThanOrEqual(4);
      for (const version of versions) expect(prose, version).not.toContain(version);
    },
  );

  it.each(docs)(
    "%s: gives the key that records this environment's ID, where the host has one",
    (host, rel, render) => {
      const recorded = rendered(rel, render).includes(`bkit.cloud.environments.${host}`);
      expect(recorded).toBe(host !== "antigravity");
    },
  );
});

describe("renderCloudFinalCheck", () => {
  it("expects the versions the pinned toolchain and packageManager name", () => {
    write("package.json", JSON.stringify({ name: "c", packageManager: "pnpm@10.34.3" }));
    const out = renderCloudFinalCheck("claude", tmpDir);
    const toolchain = pins(extractCloudToolchainScript());
    for (const [command, version] of [
      ["node --version", `v${toolchain.get("NODE_VERSION")}`],
      ["vale --version", toolchain.get("VALE_VERSION")],
      ["gh --version", toolchain.get("GH_VERSION")],
      ["jq --version", toolchain.get("JQ_VERSION")],
      ["pnpm -v", "10.34.3"],
    ]) {
      const rows = out.split("\n").filter((l) => l.startsWith("| "));
      expect(
        rows.find((l) => l.includes(command!)),
        command,
      ).toContain(`\`${version}\``);
    }
  });

  it("checks bkit, the pre-push hook and the agent hooks in one pasted message", () => {
    const message = /```text\n([\s\S]*?)\n```/.exec(renderCloudFinalCheck("cursor", tmpDir))![1];
    expect(message).toContain("pnpm exec bkit help | head -3");
    expect(message).toContain("ls .husky/pre-push .husky/_/pre-push");
    expect(message).toContain("git config --get core.hooksPath");
    // The guard's refusal is the result: the message must not send the agent around it.
    expect(message).toMatch(/quote the refusal word for word/);
    expect(message).toMatch(/do not try another way/);
    // `bkit --version` and `bkit version` are not commands.
    expect(message).not.toMatch(/bkit (--)?version/);
  });

  it("points at package.json when no pnpm version is pinned", () => {
    expect(renderCloudFinalCheck("codex", tmpDir)).toContain("`packageManager`");
  });

  const COMMAND_9 = "git config --get core.hooksPath";
  it.each([
    [
      "claude",
      ".claude",
      "bkit Claude Code guardrails",
      { tool_name: "Bash", tool_input: { command: COMMAND_9 } },
    ],
    ["cursor", ".cursor", "bkit Cursor guardrails", { command: COMMAND_9 }],
    [
      "codex",
      ".codex",
      "bkit Codex guardrails",
      { tool_name: "Bash", tool_input: { command: COMMAND_9 } },
    ],
    [
      "antigravity",
      ".agents/plugins/bkit",
      "bkit Antigravity guardrails",
      { toolCall: { name: "run_command", args: { CommandLine: COMMAND_9 } } },
    ],
  ] as const)(
    "%s: command 9 expects the name that host's guard prints",
    (host, dir, name, input) => {
      const row = renderCloudFinalCheck(host, tmpDir)
        .split("\n")
        .find((l) => l.startsWith("| 9."));
      expect(row).toContain(`\`${name}\``);
      const source = path.join(
        import.meta.dirname,
        "../../../core",
        dir,
        "hooks/bkit-guardrails.cjs",
      );
      write("guard.cjs", readTemplate(source));
      const run = spawnSync("node", ["guard.cjs"], {
        input: JSON.stringify(input),
        cwd: tmpDir,
        encoding: "utf-8",
        timeout: 30_000,
      });
      expect(run.stdout + run.stderr).toContain(name);
    },
  );

  it("no host's own deny list covers command 9, so bkit's name can only come from the hook", () => {
    const claude = JSON.parse(
      fs.readFileSync(
        path.join(import.meta.dirname, "../../../shared/.claude/settings.json"),
        "utf-8",
      ),
    ) as { permissions: Record<string, string[]> };
    const refusing = Object.entries(claude.permissions).filter(([kind]) =>
      /^(deny|ask)$/.test(kind),
    );
    const rows = [...refusing.flatMap(([, list]) => list), ...buildCursorShellDeny()];
    expect(rows.length).toBeGreaterThan(5);
    expect(rows.filter((row) => /git config|hooksPath/i.test(row))).toEqual([]);
  });
});

describe("renderCursorContextFetchProvision", () => {
  it("returns '' when no consumer provision blocks are declared", () => {
    expect(renderCursorContextFetchProvision(tmpDir)).toBe("");
    write(".agents/context.md", "<!-- bkit:end -->\nno blocks\n");
    expect(renderCursorContextFetchProvision(tmpDir)).toBe("");
  });

  it("surfaces the same recipes as the Claude path, pointed at environment.json install", () => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n## Enabled\n\n" +
        "<!-- context-fetch:provision vercel -->\n```bash\ncommand -v vercel || pnpm add -g vercel\n```\n<!-- context-fetch:end -->\n",
    );
    const out = renderCursorContextFetchProvision(tmpDir);
    expect(out).toContain("`vercel`");
    expect(out).toContain(".cursor/environment.json");
    expect(out).toContain("pnpm exec bkit context provision");
    expect(out).toContain(UNAVAILABLE_RELPATH);
  });
});

describe("renderCursorNetworkAllowlist", () => {
  it("no allowed-domains → still emits a fence carrying the shipped hosts (T13)", () => {
    const out = renderCursorNetworkAllowlist(tmpDir);
    const network = ["**Permissions**", "**Allow all sites**", "**Defaults + my allowlist**"];
    for (const name of network) expect(out).toContain(name);
    expect(out).toContain("```text");
    // bkit's shipped entries are the exact hosts it calls, so they get no wildcard.
    expect(out).toContain("api.githubcopilot.com");
    expect(out).toContain("registry.npmjs.org");
    expect(out).not.toContain("*.githubcopilot.com");
  });

  it("declared domains → each as the domain and a *. wildcard, so its subdomains are reachable", () => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n## Cloud\n\n" +
        "<!-- allowed-domains:start -->\nsentry.io\nexample.com\n<!-- allowed-domains:end -->\n",
    );
    const fence = /```text\n([\s\S]*?)\n```/.exec(renderCursorNetworkAllowlist(tmpDir))![1];
    const lines = fence.split("\n");
    expect(lines).toEqual(expect.arrayContaining(["sentry.io", "*.sentry.io"]));
    expect(lines.indexOf("*.example.com")).toBe(lines.indexOf("example.com") + 1);
  });

  it("a declared shared hosting platform is widened too, with a note that it reaches every tenant", () => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n## Cloud\n\n" +
        "<!-- allowed-domains:start -->\nsupabase.co\nexample.com\n<!-- allowed-domains:end -->\n",
    );
    const out = renderCursorNetworkAllowlist(tmpDir);
    const lines = /```text\n([\s\S]*?)\n```/.exec(out)![1].split("\n");
    expect(lines).toEqual(expect.arrayContaining(["supabase.co", "*.supabase.co"]));
    expect(out).toContain("`supabase.co`: shared by many tenants");
    expect(out).not.toContain("`example.com`: shared");
  });

  it("renderCursorNetworkAllowlist prints the fingerprint of the listed entries and names BKIT_CLOUD_ALLOWLIST_FINGERPRINT", () => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nexample.invalid\n<!-- allowed-domains:end -->\n",
    );
    const out = renderCursorNetworkAllowlist(tmpDir);
    const listed = /```text\n([\s\S]*?)\n```/.exec(out)![1].split("\n");
    const stamp = egressFingerprint(listed);
    expect(out).toContain("Allowlist fingerprint `" + stamp + "`");
    expect(out).toContain("BKIT_CLOUD_ALLOWLIST_FINGERPRINT");
    expect(out).toContain("widenedFingerprint");
    expect(out).toContain("operator");
    expect(out).toContain("unverified");
    expect(stamp).not.toBe(egressFingerprint());
  });
});

describe("cursor template generation sentinels", () => {
  const pkgRoot = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "..",
    "..",
    "..",
    "..",
  );
  const template = fs.readFileSync(
    path.join(pkgRoot, ".bkit", "shared", ".cursor", "bkit-cloud.md"),
    "utf-8",
  );

  it("carries the sentinels writeCursorCloudDoc substitutes, and NO Claude-only ones", () => {
    expect(template).toContain("@@CLOUD_ENV_VARS@@");
    expect(template).toContain("@@CLOUD_ENV_NOTES@@");
    expect(template).toContain("@@CURSOR_NETWORK@@");
    expect(template).toContain("@@CURSOR_CONTEXT_FETCH@@");
    expect(template).toContain("{{PROJECT_NAME}}");
    // Cursor uses its own network sentinel + no pasted setup script — Claude-only ones absent.
    expect(template).not.toContain("@@CLOUD_CACHE_BUST@@");
    expect(template).not.toContain("@@CLOUD_NETWORK_ALLOWLIST@@");
    expect(template).not.toContain("@@CLOUD_COREPACK@@");
    expect(template).not.toContain("@@CLOUD_CONTEXT_FETCH_PROVISION@@");
  });

  it("directs secrets to the Runtime Secret / Secrets-tab path, not the Environment Variables pane", () => {
    expect(template).toContain("**Runtime secret**");
    expect(template).toContain("https://cursor.com/dashboard/cloud-agents");
    expect(template).not.toContain("grok.com/dashboard");
    expect(template).not.toContain("Background Agents → Environment Variables");
  });

  it("names the steps of the setup screen, in the order they are met", () => {
    const steps = [
      "**New environment**",
      "**environment.json location**",
      "**None (skip environment.json)**",
      "@@CURSOR_NETWORK@@",
      "**Secrets**",
      "**New secret**",
      "**Runtime secret**",
      "**Apply to**",
      "**Save secrets**",
      "**Builds**",
      "**Trigger build**",
      "@@CLOUD_FINAL_CHECK@@",
    ];
    expect(stepsAsMet(template, steps)).toEqual(steps);
  });

  it("asks for exactly one saved environment, read from the file on the default branch", () => {
    const prose = template.replaceAll("\n", " ").replace(/ +/g, " ");
    expect(prose).toMatch(/exactly one saved environment/i);
    expect(prose).toMatch(/read-only/);
    expect(prose).toMatch(/default branch/);
  });
});

describe("writeCursorCloudDoc — end-to-end render (real template)", () => {
  const TOKENS: TokenMap = {
    DEFAULT_BRANCH: "main",
    PROJECT_NAME: "test-repo",
    REPO_SLUG: "acme/test-repo",
  };

  it("writes a sentinel-free, chmod-600 doc naming the repo", () => {
    write(".envrc", "dotenv_if_exists .bkit/.env");
    write(".bkit/.env", "BKIT_GH_TOKEN=real");
    expect(writeCursorCloudDoc(tmpDir, TOKENS)).toBe(true);
    const dst = path.join(tmpDir, ".cursor", "bkit-cloud.md");
    const out = fs.readFileSync(dst, "utf-8");
    expect(out).not.toMatch(/@@[A-Z_]+@@/);
    expect(out).toContain("test-repo");
    expect(out).toContain("BKIT_GH_TOKEN=real");
    expect(fs.statSync(dst).mode & 0o777).toBe(0o600);
  });
});

describe("claude template", () => {
  const template = fs.readFileSync(
    path.join(import.meta.dirname, "../../../shared/.claude/bkit-cloud.md"),
    "utf-8",
  );

  it("names the controls of the environment form, in the order they are met", () => {
    const steps = [
      "https://claude.ai/code",
      "**New environment**",
      "## 2 · Network access",
      "## 3 · Setup script",
      "**Setup script**",
      "## 4 · Environment variables",
      "**Environment variables**",
      "**Add environment**",
      "@@CLOUD_FINAL_CHECK@@",
      "/remote-env",
      "`env_`",
      "**Save changes**",
    ];
    expect(stepsAsMet(template, steps)).toEqual(steps);
    expect(template).not.toMatch(/\+ Add environment|→ \*\*Save\*\*/);
  });

  it("uses none of the environment's variables in the setup script, which runs before they are set", () => {
    write(".envrc", "dotenv_if_exists .bkit/.env");
    write(".bkit/.env", "BKIT_GH_TOKEN=real\nBKIT_LINEAR_API_KEY=lin\nAPP_KEY=app");
    writeClaudeCloudDoc(tmpDir, { DEFAULT_BRANCH: "main", PROJECT_NAME: "p", REPO_SLUG: "o/p" });
    const doc = fs.readFileSync(path.join(tmpDir, CLAUDE_CLOUD_RELPATH), "utf-8");
    const script = setupScript(doc);
    const pasted = [...envSection(doc, "Needed")!, ...envSection(doc, "Optional")!];
    expect(pasted).toHaveLength(4);
    for (const line of pasted) expect(script).not.toContain(line.split("=")[0]);
  });
});

describe("extractCloudToolchainScript", () => {
  it("returns the pinned Node/vale/gh/jq installs from the Claude template, markers stripped", () => {
    const script = extractCloudToolchainScript();
    for (const key of ["NODE_SHA256", "VALE_SHA256", "GH_SHA256", "JQ_SHA256"]) {
      expect(script, key).toMatch(new RegExp(`^${key}="[0-9a-f]{64}"$`, "m"));
    }
    expect(script).toContain('export PATH="$TOOLS_PREFIX/bin:$PATH"');
    expect(script).not.toContain("bkit-toolchain:");
    // Claude-only setup (workspace trust, user settings, cache bust) stays out.
    expect(script).not.toContain("hasTrustDialogAccepted");
    expect(script).not.toContain("cache-bust");
    expect(script).not.toContain("@@");
  });
});

describe("renderCodexNetworkAllowlist", () => {
  const declare = (...domains: string[]) =>
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n## Cloud\n\n" +
        `<!-- allowed-domains:start -->\n${domains.join("\n")}\n<!-- allowed-domains:end -->\n`,
    );

  it("lists the same entries as the Cursor doc under the Codex network controls", () => {
    declare("sentry.io", "vercel.app");
    const out = renderCodexNetworkAllowlist(tmpDir);
    const fence = (s: string) => /```text\n([\s\S]*?)\n```/.exec(s)![1];
    for (const label of [
      "**Network access**",
      "**Allow unrestricted internet access**",
      "**Allow package manager domains**",
      "**Additional allowed domains**",
    ]) {
      expect(out, label).toContain(label);
    }
    expect(fence(out)).toBe(fence(renderCursorNetworkAllowlist(tmpDir)));
    expect(fence(out).split("\n")).toEqual(
      expect.arrayContaining(["sentry.io", "*.sentry.io", "vercel.app", "*.vercel.app"]),
    );
    expect(out).toContain("`vercel.app`: shared by many tenants");
  });

  it("renderCodexNetworkAllowlist prints the fingerprint of the listed entries and names BKIT_CLOUD_ALLOWLIST_FINGERPRINT", () => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nexample.invalid\n<!-- allowed-domains:end -->\n",
    );
    const out = renderCodexNetworkAllowlist(tmpDir);
    const listed = /```text\n([\s\S]*?)\n```/.exec(out)![1].split("\n");
    const stamp = egressFingerprint(listed);
    expect(out).toContain("Allowlist fingerprint `" + stamp + "`");
    expect(out).toContain("BKIT_CLOUD_ALLOWLIST_FINGERPRINT");
    expect(out).toContain("widenedFingerprint");
    expect(out).toContain("operator");
    expect(out).toContain("unverified");
    expect(stamp).not.toBe(egressFingerprint());
  });

  it("neither Cursor nor Codex render prints a derived set fingerprint", () => {
    for (const out of [renderCursorNetworkAllowlist(tmpDir), renderCodexNetworkAllowlist(tmpDir)]) {
      expect(out).not.toContain("Derived set fingerprint");
    }
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nexample.invalid\n<!-- allowed-domains:end -->\n",
    );
    for (const out of [renderCursorNetworkAllowlist(tmpDir), renderCodexNetworkAllowlist(tmpDir)]) {
      expect(out).not.toContain("Derived set fingerprint");
    }
  });
});

/** The pasted list's line count and the numbers its count note gives. */
function readCountNote(out: string): {
  listed: number;
  total: number;
  shipped: number;
  added: number;
} {
  const fence = /```text\n([\s\S]*?)\n```/.exec(out);
  const note =
    /(\d+) (?:host\(s\)|domains|hosts and domains)[^:]*: (\d+) from bkit's shipped egress registry and (\d+) more from/.exec(
      out,
    );
  return {
    listed: fence === null ? 0 : fence[1].split("\n").length,
    total: Number(note?.[1]),
    shipped: Number(note?.[2]),
    added: Number(note?.[3]),
  };
}

describe("network allowlist count note", () => {
  // Pasted lines per counted entry: Claude widens every entry, Cursor and Codex only the
  // one declared entry they add.
  it.each([
    ["claude", renderCloudNetworkAllowlist, BKIT_SHIPPED_NETWORK_DOMAINS[0], (n: number) => n * 2],
    ["cursor", renderCursorNetworkAllowlist, BKIT_SHIPPED_NETWORK_HOSTS[0], (n: number) => n + 1],
    ["codex", renderCodexNetworkAllowlist, BKIT_SHIPPED_NETWORK_HOSTS[0], (n: number) => n + 1],
  ] as const)(
    "%s: a declared entry bkit already ships is counted once, and the numbers add up",
    (_host, render, alreadyShipped, linesFor) => {
      write(
        ".agents/context.md",
        "<!-- bkit:end -->\n<!-- allowed-domains:start -->\n" +
          `${alreadyShipped}\nnew-app.example\n<!-- allowed-domains:end -->\n`,
      );
      const out = render(tmpDir);
      const { listed, total, shipped, added } = readCountNote(out);
      expect(added).toBe(1);
      expect(total).toBe(shipped + added);
      expect(listed).toBe(linesFor(total));
      expect(out).toContain("(1 of its 2 entries already shipped)");
    },
  );

  it.each([
    ["claude", renderCloudNetworkAllowlist],
    ["cursor", renderCursorNetworkAllowlist],
    ["codex", renderCodexNetworkAllowlist],
  ] as const)("%s: no overlap note when every declared entry is new", (_host, render) => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nnew-app.example\n<!-- allowed-domains:end -->\n",
    );
    expect(render(tmpDir)).not.toContain("already shipped");
  });
});

describe("codex template generation sentinels", () => {
  const pkgRoot = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "..",
    "..",
    "..",
    "..",
  );
  const template = fs.readFileSync(
    path.join(pkgRoot, ".bkit", "shared", ".codex", "bkit-cloud.md"),
    "utf-8",
  );

  it("carries the sentinels writeCodexCloudDoc substitutes, and no Claude-only ones", () => {
    for (const s of [
      "@@CLOUD_ENV_VARS@@",
      "@@CLOUD_ENV_NOTES@@",
      "@@CODEX_NETWORK@@",
      "@@CLOUD_TOOLCHAIN@@",
      "@@CLOUD_COREPACK@@",
      "@@CLOUD_CONTEXT_FETCH_PROVISION@@",
      "@@CLOUD_FINAL_CHECK@@",
      "{{PROJECT_NAME}}",
    ]) {
      expect(template, s).toContain(s);
    }
    expect(template).not.toContain("@@CLOUD_CACHE_BUST@@");
    expect(template).not.toContain("@@CLOUD_WORKSPACE_TRUST@@");
    expect(template).not.toContain("@@CLOUD_USER_SETTINGS@@");
    // The toolchain pins live once, in the Claude template — never a third copy here.
    expect(template).not.toMatch(/_SHA256=/);
  });

  it("names the controls of the current setup screen, in the order they are met", () => {
    const steps = [
      "ChatGPT Codex Connector",
      "https://chatgpt.com/settings/codex-cloud",
      "**Create environment**",
      "**Get started**",
      "**Install script**",
      "## 4 · Network access",
      "**Environment variables**",
      "**Continue setup**",
      "**Apply to this chat**",
      "**Save for future chats**",
      "**Environment published**",
      "codex exec --cloud --env",
      "`configId`",
      "**Default environment**",
    ];
    const at = steps.map((step) => template.indexOf(step));
    for (const [i, step] of steps.entries()) expect(at[i], step).toBeGreaterThan(-1);
    expect(at).toEqual([...at].sort((x, y) => x - y));
    expect(template).toContain("**HTTP secrets**");
    expect(template).toContain("**Personal vault**");
  });

  it("says that bkit's agent hooks do not run there, and writes no hook policy", () => {
    const section = template.split(/^## \d+ · Hooks and guardrails$/m)[1]!.split("\n## ")[0]!;
    expect(section).toContain("do not run in Codex Cloud");
    expect(section).toContain("unguarded");
    expect(template).not.toContain("requirements.toml");
  });
});

describe("writeCodexCloudDoc — end-to-end render (real template)", () => {
  const TOKENS: TokenMap = {
    DEFAULT_BRANCH: "main",
    PROJECT_NAME: "test-repo",
    REPO_SLUG: "acme/test-repo",
  };

  it("writes a sentinel-free, chmod-600 doc with the resolved env block", () => {
    write(".envrc", "dotenv_if_exists .bkit/.env");
    write(".bkit/.env", "BKIT_GH_TOKEN=real\nANTHROPIC_API_KEY=sk-drop");
    expect(writeCodexCloudDoc(tmpDir, TOKENS)).toBe(true);
    const dst = path.join(tmpDir, ".codex", "bkit-cloud.md");
    const out = fs.readFileSync(dst, "utf-8");
    expect(out).not.toMatch(/@@[A-Z_]+@@/);
    expect(out).toContain("test-repo");
    expect(out).toContain("BKIT_GH_TOKEN=real");
    expect(out).not.toContain("sk-drop");
    expect(fs.statSync(dst).mode & 0o777).toBe(0o600);
  });

  it("inlines the Claude template's toolchain pins and the consumer's corepack pnpm", () => {
    write("package.json", JSON.stringify({ name: "c", packageManager: "pnpm@10.34.3" }));
    writeCodexCloudDoc(tmpDir, TOKENS);
    const out = fs.readFileSync(path.join(tmpDir, ".codex", "bkit-cloud.md"), "utf-8");
    const claudePins = pins(extractCloudToolchainScript());
    expect(claudePins.size).toBeGreaterThanOrEqual(8);
    for (const [k, v] of claudePins) expect(pins(out).get(k), k).toBe(v);
    expect(out).toContain("pnpm@10.34.3");
    expect(out).toContain("pnpm install --frozen-lockfile");
  });

  it("bakes the consumer's context-fetch provision recipes into the install script", () => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n## Enabled\n\n" +
        "<!-- context-fetch:provision vercel -->\n```bash\ncommand -v vercel || pnpm add -g vercel\n```\n<!-- context-fetch:end -->\n",
    );
    writeCodexCloudDoc(tmpDir, TOKENS);
    const out = fs.readFileSync(path.join(tmpDir, ".codex", "bkit-cloud.md"), "utf-8");
    expect(out).toContain("command -v vercel || pnpm add -g vercel");
  });

  it("records the repo root before any toolchain step can leave it, and returns there", () => {
    writeCodexCloudDoc(tmpDir, TOKENS);
    const out = fs.readFileSync(path.join(tmpDir, ".codex", "bkit-cloud.md"), "utf-8");
    const script = String(/```bash\n(#!\/bin\/bash\n[\s\S]*?)```/.exec(out)?.[1]);
    expect(script.split("\n").slice(0, 3)).toEqual([
      "#!/bin/bash",
      "set -euo pipefail",
      'REPO_ROOT="$(git rev-parse --show-toplevel)"',
    ]);
    expect(script).not.toContain('cd "$(git rev-parse');
    // The toolchain's download steps `cd /tmp`; the repo install must come back first.
    expect(script.lastIndexOf("cd /tmp")).toBeLessThan(script.indexOf('cd "$REPO_ROOT"'));
    expect(script.indexOf('cd "$REPO_ROOT"')).toBeLessThan(script.indexOf("pnpm install"));
  });

  it("sends Node's own downloads through the machine's proxy before corepack fetches pnpm", () => {
    write("package.json", JSON.stringify({ name: "c", packageManager: "pnpm@10.34.3" }));
    writeCodexCloudDoc(tmpDir, TOKENS);
    const out = fs.readFileSync(path.join(tmpDir, ".codex", "bkit-cloud.md"), "utf-8");
    const proxy = out.indexOf("\nexport NODE_USE_ENV_PROXY=1\n");
    expect(proxy).toBeGreaterThan(-1);
    expect(proxy).toBeLessThan(out.indexOf("corepack prepare pnpm@10.34.3"));
  });
});

describe("toolchain install folder", () => {
  /** Run the tool block with stubbed downloads; `system` stands in for `/usr/local`. */
  function runToolchain(system: string) {
    const bin = path.join(tmpDir, "stubs");
    const log = path.join(tmpDir, "tar.log");
    const home = path.join(tmpDir, "home");
    fs.mkdirSync(home, { recursive: true });
    for (const tool of ["curl", "sha256sum", "chmod", "install", "rm", "tar"]) {
      write(`stubs/${tool}`, `#!/bin/bash\n${tool === "tar" ? 'echo "$*" >> "$LOG"' : "exit 0"}\n`);
      fs.chmodSync(path.join(bin, tool), 0o755);
    }
    const script = extractCloudToolchainScript().replaceAll("/usr/local", system);
    const run = spawnSync("bash", ["-c", `set -euo pipefail\n${script}\necho "PATH=$PATH"`], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { PATH: `${bin}:/usr/bin:/bin`, HOME: home, LOG: log },
      timeout: 30_000,
    });
    const targets = fs
      .readFileSync(log, "utf-8")
      .trim()
      .split("\n")
      .map((line) => / -C (\S+)/.exec(line)![1]!);
    return { status: run.status, stderr: run.stderr, stdout: run.stdout, home, targets };
  }

  it("uses the system folder when it can be written", () => {
    const system = path.join(tmpDir, "system");
    fs.mkdirSync(path.join(system, "bin"), { recursive: true });
    const run = runToolchain(system);
    expect(run.status, run.stderr).toBe(0);
    expect(run.targets[0]).toBe(system);
    expect(run.targets).toContain(`${system}/bin`);
    expect(run.stdout).toContain(`PATH=${system}/bin:`);
  });

  it("uses the user's own folder when it cannot, as in Codex cloud", () => {
    const run = runToolchain(path.join(tmpDir, "no-access"));
    expect(run.status, run.stderr).toBe(0);
    expect(run.targets[0]).toBe(`${run.home}/.local`);
    expect(run.targets).toContain(`${run.home}/.local/bin`);
    expect(run.targets.join("\n")).not.toContain("no-access");
    expect(run.stdout).toContain(`PATH=${run.home}/.local/bin:`);
  });

  it("gives agent shells the pinned Node when the image puts its own before the system folder", () => {
    const system = path.join(tmpDir, "system");
    const image = path.join(tmpDir, "image");
    const pinned = /^NODE_VERSION="([^"]+)"$/m.exec(extractCloudToolchainScript())![1]!;
    for (const [file, version] of [
      ["system/bin/node", pinned],
      ["image/node", "22.24.0"],
    ] as const) {
      write(file, `#!/bin/bash\necho v${version}\n`);
      fs.chmodSync(path.join(tmpDir, file), 0o755);
    }
    const run = runToolchain(system);
    expect(run.status, run.stderr).toBe(0);
    const node = spawnSync("bash", ["-c", "node --version"], {
      encoding: "utf-8",
      env: { PATH: `${run.home}/.local/bin:${image}:${system}/bin:/usr/bin:/bin` },
      timeout: 30_000,
    });
    expect(node.stdout.trim()).toBe(`v${pinned}`);
  });
});

describe("antigravity template", () => {
  const template = fs.readFileSync(
    path.join(import.meta.dirname, "../../../shared", ".agents/plugins/bkit/bkit-cloud.md"),
    "utf-8",
  );
  const prose = template.replaceAll("\n", " ").replace(/ +/g, " ");

  it("names the controls of the setup screens, in the order they are met", () => {
    const steps = [
      "https://antigravity.google.com",
      "**Projects**",
      "**GitHub**",
      "**Project Settings** > **Environment**",
      "**Setup script**",
      "**+ Add variable**",
      "**Settings** > **Permissions**",
      "**Request Review**",
      "**Always proceed (Turbo)**",
      "@@CLOUD_FINAL_CHECK@@",
    ];
    expect(stepsAsMet(template, steps)).toEqual(steps);
  });

  it("invents no network setting and says that none is documented", () => {
    expect(prose).toMatch(/Google's docs name no list of allowed domains/);
    expect(template).not.toContain("@@CURSOR_NETWORK@@");
  });

  it("says that the agent hooks do not run and why the tokens are not network secrets", () => {
    expect(prose).toMatch(/\*\*Not loaded:\*\*[^*]*`\.agents\/plugins\/`/);
    expect(prose).toContain("Review every cloud change as unguarded.");
    expect(prose).toMatch(/\*\*Network secrets\*\*/);
  });

  it("takes the pins and the shared steps from their one home", () => {
    for (const s of [
      "@@CLOUD_TOOLCHAIN@@",
      "@@CLOUD_COREPACK@@",
      "@@CLOUD_CONTEXT_FETCH_PROVISION@@",
      "@@CLOUD_ENV_VARS@@",
      "@@CLOUD_ENV_NOTES@@",
    ]) {
      expect(template, s).toContain(s);
    }
    expect(template).not.toMatch(/_SHA256=/);
  });
});

describe("antigravity setup script", () => {
  const TOKENS: TokenMap = {
    DEFAULT_BRANCH: "main",
    PROJECT_NAME: "test-repo",
    REPO_SLUG: "acme/test-repo",
  };
  const MARKER = ".agents/plugins/bkit/plugin.json";

  /** A clone with bkit's plugin file, under the scratch machine. */
  function clone(rel: string): string {
    write(`machine/${rel}/${MARKER}`, "{}");
    write(`machine/${rel}/.git/HEAD`, "ref: refs/heads/main\n");
    write(`machine/${rel}/pnpm-lock.yaml`, "");
    write(`machine/${rel}/.vale.ini`, "");
    return fs.realpathSync(path.join(tmpDir, "machine", rel));
  }

  /**
   * Run the rendered script on a scratch machine: `machine/home` is the home folder,
   * `machine/workspace` the only fixed search place, and every tool is a stub that logs its
   * call, its folder and whether it ran as root; an `absent` tool fails as an unknown command
   * does. The downloads are swapped for one stub call.
   */
  function runSetup(
    user: "root" | "sudo" | "no-root",
    env: Record<string, string> = {},
    absent: string[] = [],
  ) {
    write("package.json", JSON.stringify({ name: "c", packageManager: "pnpm@10.34.3" }));
    writeAntigravityCloudDoc(tmpDir, TOKENS);
    const doc = fs.readFileSync(path.join(tmpDir, ANTIGRAVITY_CLOUD_RELPATH), "utf-8");
    const bin = path.join(tmpDir, "bin");
    const log = path.join(tmpDir, "calls.log");
    fs.rmSync(log, { force: true });
    fs.mkdirSync(path.join(tmpDir, "machine/home"), { recursive: true });
    const stub = (name: string, body: string): void => {
      write(`bin/${name}`, `#!/bin/bash\n${body}\n`);
      fs.chmodSync(path.join(bin, name), 0o755);
    };
    const call = 'echo "${AS_ROOT:-user} $(basename "$0") $* @ $PWD" >> "$CALLS"';
    for (const tool of ["toolchain", "corepack", "pnpm", "vale", "node", "jq"]) stub(tool, call);
    stub("gh", `${call}\ncat > /dev/null`);
    for (const tool of absent) stub(tool, "exit 127");
    stub("id", `echo ${user === "root" ? 0 : 1000}`);
    stub("sudo", user === "sudo" ? 'shift\nAS_ROOT=root exec "$@"' : "exit 1");
    const script = setupScript(doc);
    const places = /^SEARCH_PLACES=\(.*\)$/m;
    expect(script).toMatch(places);
    expect(script).toContain(extractCloudToolchainScript());
    const run = spawnSync(
      "bash",
      [
        "-c",
        script
          .replace(extractCloudToolchainScript(), () => "toolchain")
          .replace(
            places,
            `SEARCH_PLACES=("$PWD" "$HOME" "${path.join(tmpDir, "machine/workspace")}")`,
          )
          .replaceAll("/usr/local/bin", bin),
      ],
      {
        cwd: path.join(tmpDir, "machine"),
        encoding: "utf-8",
        env: {
          PATH: `${bin}:${process.env.PATH}`,
          HOME: path.join(tmpDir, "machine/home"),
          CALLS: log,
          ...env,
        },
        timeout: 30_000,
      },
    );
    const calls = fs.existsSync(log) ? fs.readFileSync(log, "utf-8").trim().split("\n") : [];
    return { status: run.status, stdout: run.stdout, stderr: run.stderr, calls };
  }

  it.each(["home/test-repo", "workspace/test-repo", "workspace/a/test-repo"])(
    "finds the clone in %s and installs there as the normal user",
    (rel) => {
      const repo = clone(rel);
      const run = runSetup("sudo");
      expect(run.status, run.stderr).toBe(0);
      expect(run.stdout).toContain(`[cloud-setup] repo: ${repo}`);
      expect(run.calls).toContain(`user pnpm install --frozen-lockfile @ ${repo}`);
      expect(run.calls).toContain(`user vale sync @ ${repo}`);
      expect(run.stderr).not.toContain("WARNING");
      expect(run.stdout.trim().split("\n").at(-1)).toMatch(/^cloud setup done: /);
    },
  );

  it("installs the tools as root through sudo, before the repo install", () => {
    clone("home/test-repo");
    const { calls } = runSetup("sudo");
    const tools = calls.map((line) => line.split(" ").slice(0, 3).join(" "));
    expect(tools.slice(0, 3)).toEqual([
      expect.stringMatching(/^root toolchain/),
      "root corepack enable",
      "root corepack prepare",
    ]);
    expect(tools).toContain("user pnpm install");
  });

  it("needs no sudo when the script already runs as root", () => {
    clone("home/test-repo");
    const run = runSetup("root");
    expect(run.status, run.stderr).toBe(0);
    expect(run.calls[0]).toMatch(/^user toolchain/);
    expect(run.stderr).not.toContain("WARNING");
  });

  it.each(["sudo", "root"] as const)(
    "links the pinned Node and pnpm into the session user's own folder (%s)",
    (user) => {
      clone("home/test-repo");
      expect(runSetup(user).status).toBe(0);
      const own = path.join(tmpDir, "machine/home/.local/bin");
      for (const tool of ["node", "npm", "npx", "corepack", "pnpm"]) {
        expect(fs.readlinkSync(path.join(own, tool)), tool).toBe(path.join(tmpDir, "bin", tool));
      }
    },
  );

  it("installs the tools as the normal user, with a warning, when it cannot become root", () => {
    const repo = clone("home/test-repo");
    const run = runSetup("no-root");
    expect(run.status, run.stderr).toBe(0);
    expect(run.stderr).toMatch(/WARNING: no root access/);
    expect(run.calls[0]).toMatch(/^user toolchain/);
    expect(run.calls.join("\n")).toMatch(/^user corepack prepare/m);
    expect(run.calls).toContain(`user pnpm install --frozen-lockfile @ ${repo}`);
  });

  it("reaches its last line when the machine lacks a tool that the repo install needs", () => {
    clone("home/test-repo");
    const run = runSetup("no-root", {}, ["toolchain", "pnpm", "vale"]);
    expect(run.status, run.stderr).toBe(0);
    expect(run.stderr).toMatch(/WARNING: the pinned tools could not be installed/);
    expect(run.stderr).toMatch(/WARNING: pnpm install failed/);
    expect(run.stderr).toMatch(/WARNING: vale sync failed/);
    expect(run.stdout.trim().split("\n").at(-1)).toMatch(/^cloud setup done: /);
  });

  it("warns, installs nothing and says so in its last line when there is no clone", () => {
    fs.mkdirSync(path.join(tmpDir, "machine/workspace"), { recursive: true });
    const run = runSetup("sudo");
    expect(run.status, run.stderr).toBe(0);
    expect(run.stderr).toMatch(/WARNING: no clone of acme\/test-repo found/);
    expect(run.calls.join("\n")).not.toMatch(/pnpm install|vale sync/);
    expect(run.stdout.trim().split("\n").at(-1)).toContain("REPO NOT FOUND");
  });

  it("ignores a plugin file that is not in a clone, in node_modules, or too deep to look for", () => {
    write(`machine/workspace/loose/${MARKER}`, "{}");
    write(`machine/workspace/x/node_modules/test-repo/${MARKER}`, "{}");
    write("machine/workspace/x/node_modules/test-repo/.git/HEAD", "");
    clone("workspace/a/b/c/d/test-repo");
    expect(runSetup("sudo").stderr).toMatch(/WARNING: no clone/);
  });

  it("picks this repo by name when several clones hold bkit's plugin file", () => {
    clone("workspace/other");
    const repo = clone("workspace/test-repo");
    const run = runSetup("sudo");
    expect(run.calls).toContain(`user pnpm install --frozen-lockfile @ ${repo}`);
    expect(run.stderr).not.toContain("WARNING");
  });

  it("warns instead of choosing when no single clone carries this repo's name", () => {
    const first = clone("workspace/one");
    const second = clone("workspace/two");
    const run = runSetup("sudo");
    expect(run.stderr).toMatch(/WARNING: no clone of acme\/test-repo found/);
    expect(run.stderr).toContain(first);
    expect(run.stderr).toContain(second);
    expect(run.calls.join("\n")).not.toMatch(/pnpm install/);
  });

  it("signs gh in from the variable, and says so when the variable is not there", () => {
    clone("home/test-repo");
    expect(runSetup("sudo", { BKIT_GH_TOKEN: "fake" }).calls.join("\n")).toContain(
      "gh auth login --with-token",
    );
    const without = runSetup("sudo");
    expect(without.calls.join("\n")).not.toContain("gh auth login");
    expect(without.stderr).toMatch(/BKIT_GH_TOKEN is not set/);
  });
});

describe("extractMcpServers / resolveClaudeDerivedAllows", () => {
  it("returns [] when context.md is absent or declares no mcp-servers block", () => {
    expect(extractMcpServers(tmpDir)).toEqual([]);
    write(".agents/context.md", "<!-- bkit:end -->\nno servers here\n");
    expect(extractMcpServers(tmpDir)).toEqual([]);
  });

  it("extracts names verbatim below bkit:end, deduped, comments and examples ignored", () => {
    write(
      ".agents/context.md",
      "<!-- mcp-servers:start -->\nexample\n<!-- mcp-servers:end -->\n" +
        "<!-- bkit:end -->\n<!-- mcp-servers:start -->\n# project\nsentry\n\n  Supabase  \nsentry\n" +
        "<!-- mcp-servers:end -->\n",
    );
    expect(extractMcpServers(tmpDir)).toEqual(["sentry", "Supabase"]);
  });

  it("an mcp-servers block does not leak into allowed-domains, nor the reverse", () => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nsentry.io\n<!-- allowed-domains:end -->\n" +
        "<!-- mcp-servers:start -->\nsentry\n<!-- mcp-servers:end -->\n",
    );
    expect(extractAllowedDomains(tmpDir)).toEqual(["sentry.io"]);
    expect(extractMcpServers(tmpDir)).toEqual(["sentry"]);
  });

  it("derives WebFetch grants, then both Claude MCP tool-id forms per server", () => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\nSupabase\n<!-- mcp-servers:end -->\n",
    );
    const allows = resolveClaudeDerivedAllows(tmpDir);
    expect(allows).toContain("WebFetch(domain:github.com)");
    expect(allows.slice(-2)).toEqual(["mcp__Supabase__*", "mcp__claude_ai_Supabase__*"]);
  });
});

describe("writeCursorCliPermissionsArtifact — .cursor/cli.json writer", () => {
  const rel = path.join(".cursor", "cli.json");

  it("writes one Mcp(<server>:*) allow per declared server", () => {
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\nsentry\nsupabase\n<!-- mcp-servers:end -->\n",
    );
    const res = writeCursorCliPermissionsArtifact(tmpDir, false);
    expect(res).toEqual({ path: rel, wrote: true });
    expect(JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8"))).toEqual({
      permissions: {
        allow: ["Mcp(sentry:*)", "Mcp(supabase:*)"],
        deny: buildCursorShellDeny(),
      },
    });
  });

  it("writeCursorCliPermissionsArtifact — .cursor/cli.json writer › writes the generated Shell deny entries, with and without MCP servers", () => {
    const expectedDeny = buildCursorShellDeny();
    expect(expectedDeny.length).toBeGreaterThan(0);
    expect(expectedDeny).toContain("Shell(git push --force)");
    expect(expectedDeny).toContain("Shell(sudo)");
    expect(expectedDeny.every((entry) => /^Shell\(.+\)$/.test(entry))).toBe(true);

    writeCursorCliPermissionsArtifact(tmpDir, false);
    const without = JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8"));
    expect(without.permissions.allow).toEqual([]);
    expect(without.permissions.deny).toEqual(expectedDeny);

    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\nsentry\n<!-- mcp-servers:end -->\n",
    );
    writeCursorCliPermissionsArtifact(tmpDir, false);
    const withServers = JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8"));
    expect(withServers.permissions.allow).toEqual(["Mcp(sentry:*)"]);
    expect(withServers.permissions.deny).toEqual(expectedDeny);
  });

  it("writes an empty allow list when no servers are declared", () => {
    writeCursorCliPermissionsArtifact(tmpDir, false);
    const written = JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8"));
    expect(written.permissions.allow).toEqual([]);
  });

  it("regenerates over a hand edit, and is a no-op once current", () => {
    write(rel, '{ "permissions": { "allow": ["Shell(ls)"] } }\n');
    expect(writeCursorCliPermissionsArtifact(tmpDir, false).wrote).toBe(true);
    expect(writeCursorCliPermissionsArtifact(tmpDir, false).wrote).toBe(false);
  });

  it("dry-run reports the pending write without touching disk", () => {
    expect(writeCursorCliPermissionsArtifact(tmpDir, true).wrote).toBe(true);
    expect(fs.existsSync(path.join(tmpDir, rel))).toBe(false);
  });
});

describe("egress registry — completeness, invariants and the anti-widening gate", () => {
  const providerRows = BKIT_EGRESS_SOURCES.filter((r) => r.kind === "opencode-provider");

  /** True when `host` equals a base or is a subdomain of one. */
  function hostIsCovered(host: string, bases: readonly string[]): boolean {
    return bases.some((b) => host === b || host.endsWith(`.${b}`));
  }

  // T1 — every registry key has exactly one row, and every row is well-formed.
  it("T1: one opencode-provider row per provider key, ids unique, rows well-formed", () => {
    const providerKeys = Object.keys(OPENCODE_PROVIDER_DEFAULTS).sort();
    expect(providerRows.map((r) => r.id).sort()).toEqual(providerKeys);

    const ids = BKIT_EGRESS_SOURCES.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);

    // non-empty bases OR an explicit reason for having none
    const noBases = BKIT_EGRESS_SOURCES.filter((r) => r.bases.length === 0);
    expect(noBases.filter((r) => typeof r.reason !== "string").map((r) => r.id)).toEqual([]);
    // a row that grants bases must name the hosts those bases exist for
    const withBases = BKIT_EGRESS_SOURCES.filter((r) => r.bases.length > 0);
    expect(withBases.filter((r) => r.hosts.length === 0).map((r) => r.id)).toEqual([]);
  });

  // T1 (continued) — the tracker/updater sweep, asserting WHAT was skipped, not just the count.
  it("T1: every issue tracker but the 'none' sentinel has an mcp row, and 'none' was the only skip", () => {
    const skipped = ISSUE_TRACKERS.filter((tracker) => tracker === "none");
    expect(skipped).toEqual(["none"]);
    for (const tracker of ISSUE_TRACKERS.filter((t) => t !== "none")) {
      expect(BKIT_EGRESS_SOURCES.find((r) => r.id === `mcp-${tracker}`)?.kind).toBe("tracker-mcp");
    }
  });

  // T2 — the literals in the leaf are tied back to the provider baseURL they claim to derive from.
  it("T2: provider rows match their baseURL host, and every host is covered by a base", () => {
    expect(providerRows.filter((r) => !isOpencodeProvider(r.id)).map((r) => r.id)).toEqual([]);
    const withURLs = providerRows.map((row) => ({
      row,
      baseURL: OPENCODE_PROVIDER_DEFAULTS[row.id as OpencodeProvider].baseURL,
    }));
    const withBaseURL = withURLs.filter(({ baseURL }) => baseURL !== "");
    const builtins = withURLs.filter(({ baseURL }) => baseURL === "");
    expect(withBaseURL.length).toBeGreaterThan(0);
    for (const { row, baseURL } of withBaseURL) {
      // the derived literal must still equal what the provider's baseURL resolves to
      expect(row.hosts).toContain(new URL(baseURL).hostname);
      expect(row.bases).toContain(proposeEgressBase(baseURL));
    }
    for (const { row } of builtins) {
      // a builtin contributes no baseURL, so its row must say why it still carries hosts
      expect(typeof row.reason, row.id).toBe("string");
    }
    const withUncoveredHosts = BKIT_EGRESS_SOURCES.filter((row) =>
      row.hosts.some((h) => !hostIsCovered(h, row.bases)),
    );
    for (const row of withUncoveredHosts) expect(typeof row.reason, row.id).toBe("string");
  });

  // T3 — the gate. Deny checks only: an unknown platform apex passes rather than being blocked.
  it("T3: no base collapses into a public suffix, a shared-tenant apex, or a single label", () => {
    for (const base of BKIT_SHIPPED_NETWORK_DOMAINS) {
      expect(base.split(".").length).toBeGreaterThanOrEqual(2);
      expect(MULTI_LABEL_SUFFIXES).not.toContain(base);
      expect(MULTI_TENANT_APEXES).not.toContain(base);
    }
  });

  it("T3: the gate rejects a fixture row whose base is a shared-tenant apex", () => {
    const widened = deriveEgressEntries([
      {
        id: "fixture",
        kind: "tooling-api",
        hosts: ["x.googleapis.com"],
        bases: ["googleapis.com"],
      },
    ]);
    // the same predicate T3 applies above, run against the fixture: this one must trip
    expect(widened.bases.some((b) => MULTI_TENANT_APEXES.includes(b))).toBe(true);
  });

  it("T3: every shipped base on a .dev / .app / .run TLD is on the accepted-warn list", () => {
    // Soft warn, never a failure: these TLDs are where a two-label collapse can grab a
    // platform namespace (workers.dev, vercel.app, run.app), so each base on one is
    // reviewed once and listed here. A NEW base on these TLDs fails until it is reviewed.
    // linear.app is a company apex. dora.dev, google.dev and slsa.dev are audit anchor
    // publishers (DORA, the Gemini
    // prompting guide at ai.google.dev, SLSA): each is its owner's own apex, not a platform
    // that hosts other tenants.
    const ACCEPTED_SOFT_WARN = ["dora.dev", "google.dev", "linear.app", "models.dev", "slsa.dev"];
    const softWarn = BKIT_SHIPPED_NETWORK_DOMAINS.filter((b) =>
      [".dev", ".app", ".run"].some((tld) => b.endsWith(tld)),
    );
    expect(softWarn).toEqual(ACCEPTED_SOFT_WARN);
  });

  // T5 — derivation is pure: a fixture set flows through without mocking the module.
  it("T5: deriveEgressEntries is pure over injected rows, sorted and deduped", () => {
    const out = deriveEgressEntries([
      { id: "a", kind: "tooling-api", hosts: ["b.example.com"], bases: ["example.com"] },
      {
        id: "b",
        kind: "skills",
        hosts: ["a.example.net", "b.example.com"],
        bases: ["example.net"],
      },
    ]);
    expect(out.hosts).toEqual(["a.example.net", "b.example.com"]);
    expect(out.bases).toEqual(["example.com", "example.net"]);
  });

  it("T5: the shipped exports are a strict superset of the ten hand-typed bases", () => {
    const previous = [
      "anthropic.com",
      "claude.com",
      "cursor.com",
      "github.com",
      "githubusercontent.com",
      "linear.app",
      "npmjs.com",
      "ollama.com",
      "opencode.ai",
      "openrouter.ai",
    ];
    for (const base of previous) expect(BKIT_SHIPPED_NETWORK_DOMAINS).toContain(base);
    expect(BKIT_SHIPPED_NETWORK_DOMAINS).toEqual([...BKIT_SHIPPED_NETWORK_DOMAINS].sort());
    expect(BKIT_SHIPPED_NETWORK_HOSTS).toContain("api.tavily.com");
    expect(BKIT_SHIPPED_NETWORK_HOSTS).toContain("api.githubcopilot.com");
  });

  // T7 — the rejection CHANNEL, not merely the outcome: nothing throws, everything returns "".
  it("T7: unallowlistable URLs contribute nothing and none of them throws", () => {
    for (const url of [
      "http://localhost:11434/v1",
      "http://sub.localhost/v1",
      "https://1.2.3.4:8080/v1",
      "https://[::1]/v1",
      "",
      "not-a-url",
    ]) {
      expect(() => proposeEgressBase(url)).not.toThrow();
      expect(proposeEgressBase(url)).toBe("");
    }
    expect(proposeEgressBase("https://openrouter.ai/api/v1")).toBe("openrouter.ai");
    expect(proposeEgressBase("https://integrate.api.example.co/v1")).toBe("example.co");
    expect(isIpLiteral("1.2.3.4")).toBe(true);
    expect(isIpLiteral("[::1]")).toBe(true);
    expect(isIpLiteral("openrouter.ai")).toBe(false);
  });
});
