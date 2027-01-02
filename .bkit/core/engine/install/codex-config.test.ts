// install/codex-config.test.ts — the non-destructive merge and strip of the project
// `.codex/config.toml`.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { describe, expect, it, vi } from "vitest";
import {
  CODEX_CONFIG_RELPATH,
  mergeCodexConfigToml,
  stripCodexConfigToml,
  writeCodexConfigToml,
} from "./codex-config";

const PLUGIN = "codex-app-tools@openai-bundled";
const PLUGIN_HEADER = `[plugins."${PLUGIN}".mcp_servers.codex_app.tools]`;
const TOOLS = [
  "create_thread",
  "send_message_to_thread",
  "attach_worktree",
  "set_thread_archived",
] as const;

/** The key of one entry: its full table and key path. */
const at = (...segments: string[]): string => JSON.stringify(segments);

const toolMode = (tool: string): string =>
  at("plugins", PLUGIN, "mcp_servers", "codex_app", "tools", tool, "approval_mode");

const CACHE_GRANT = at("permissions", "bkit", "filesystem", "~/.cache/bkit");
const DIRENV_GRANT = at("permissions", "bkit", "filesystem", "~/.local/share/direnv/allow");

/** Every entry bkit manages, with the value it writes. */
const MANAGED: Record<string, string> = {
  [at("default_permissions")]: "bkit",
  [at("approval_policy")]: "on-request",
  [at("permissions", "bkit", "extends")]: ":workspace",
  [at("permissions", "bkit", "network", "enabled")]: "true",
  [at("permissions", "bkit", "filesystem", ":workspace_roots", ".git")]: "write",
  [at("permissions", "bkit", "filesystem", ":workspace_roots", ".git/hooks")]: "read",
  [CACHE_GRANT]: "write",
  [DIRENV_GRANT]: "write",
  ...Object.fromEntries(TOOLS.map((tool) => [toolMode(tool), "approve"])),
};

/** `MANAGED` without the entries under `keys`. */
const without = (...keys: string[]): Record<string, string> =>
  Object.fromEntries(Object.entries(MANAGED).filter(([key]) => !keys.includes(key)));

/** The entries of `toml` that do not hold bkit's value. */
const notBkits = (toml: string): Record<string, string> =>
  Object.fromEntries(
    Object.entries(entries(toml)).filter(([key, value]) => MANAGED[key] !== value),
  );

/** Whether an entry key lies inside the `bkit` profile. */
const inProfile = (key: string): boolean => key.startsWith('["permissions","bkit",');

/** The entries of `found` outside the `bkit` profile. */
const outsideProfileOf = (found: Record<string, string>): Record<string, string> =>
  Object.fromEntries(Object.entries(found).filter(([key]) => !inProfile(key)));

/** Whether a project holding `toml` drifts: the merge, run without writing, would change it. */
function drifts(toml: string): boolean {
  const project = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-codex-drift-"));
  try {
    fs.mkdirSync(path.join(project, ".codex"));
    fs.writeFileSync(path.join(project, CODEX_CONFIG_RELPATH), toml);
    return writeCodexConfigToml(project, true).wrote;
  } finally {
    fs.rmSync(project, { recursive: true, force: true });
  }
}

/** A line without its comment; a `#` inside a quoted string is not one. */
function uncomment(line: string): string {
  const code = /^(?:"(?:[^"\\]|\\.)*"|'[^']*'|[^#"'])*/.exec(line)?.[0] ?? "";
  return code.trim();
}

function keySegments(key: string): string[] {
  return [...key.matchAll(/"((?:[^"\\]|\\.)*)"|'([^']*)'|([A-Za-z0-9_-]+)/g)].map(
    (m) => m[1] ?? m[2] ?? m[3] ?? "",
  );
}

/**
 * Every `key = value` of a TOML text by full path, whether it is written under a table header
 * or as a dotted key. Throws when a table or key is defined twice, which TOML rejects.
 */
function entries(toml: string): Record<string, string> {
  const out: Record<string, string> = {};
  const headers = new Set<string>();
  let table: string[] = [];
  const lines = toml.split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    const line = uncomment(lines[i] ?? "");
    if (line === "") continue;
    const header = /^\[(.+)\]$/.exec(line);
    if (header) {
      table = keySegments(header[1] ?? "");
      if (headers.has(at(...table))) throw new Error(`table defined twice: ${line}`);
      headers.add(at(...table));
      continue;
    }
    const pair = /^((?:"(?:[^"\\]|\\.)*"|'[^']*'|[^="'])+)=(.*)$/.exec(line);
    if (!pair) throw new Error(`not a TOML line: ${line}`);
    let value = (pair[2] ?? "").trim();
    while (value.startsWith("[") && !value.endsWith("]") && i + 1 < lines.length) {
      i += 1;
      value += uncomment(lines[i] ?? "");
    }
    const key = at(...table, ...keySegments(pair[1] ?? ""));
    if (key in out) throw new Error(`key defined twice: ${key}`);
    out[key] = /^(["']).*\1$/.test(value) ? value.slice(1, -1) : value;
  }
  return out;
}

/** The entries a consumer file holds; none when there is no file. */
const entriesHeld = (toml: string | null): Record<string, string> => entries(toml ?? "");

const text = (...lines: string[]): string => `${lines.join("\n")}\n`;

const readIfPresent = (file: string): string | null =>
  fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : null;

const GITHUB_SERVER = [
  "[mcp_servers.github]",
  'url = "https://api.githubcopilot.com/mcp/"',
  'bearer_token_env_var = "BKIT_GH_TOKEN"',
  'http_headers = { "X-MCP-Toolsets" = "context,issues" }',
].join("\n");

const SERENA_SERVER = [
  "[mcp_servers.serena]",
  'command = "/bin/bash"',
  "args = [",
  '  "-c",',
  "  'exec serena',",
  "]",
  'default_tools_approval_mode = "approve"',
].join("\n");

describe("codex config merge", () => {
  it("merges bkit root keys above existing tables and preserves consumer keys and mcp_servers", () => {
    expect(entries(mergeCodexConfigToml(null))).toEqual(MANAGED);

    const tableFirst = text(GITHUB_SERVER, "", SERENA_SERVER);
    const rootKeyFirst = text(
      "# Summarise sessions at 300k tokens.",
      "model_auto_compact_token_limit = 300000",
      "",
      GITHUB_SERVER,
    );
    for (const consumer of [tableFirst, rootKeyFirst]) {
      const merged = mergeCodexConfigToml(consumer);
      expect(entries(merged)).toEqual({ ...entries(consumer), ...MANAGED });
      expect(merged).toContain(GITHUB_SERVER);
      expect(mergeCodexConfigToml(merged)).toBe(merged);
    }
    expect(mergeCodexConfigToml(tableFirst)).toContain(SERENA_SERVER);
    expect(mergeCodexConfigToml(rootKeyFirst)).toContain(
      "# Summarise sessions at 300k tokens.\nmodel_auto_compact_token_limit = 300000\n",
    );

    const drifted = mergeCodexConfigToml(text('approval_policy = "never"', "", GITHUB_SERVER));
    expect(entries(drifted)[at("approval_policy")]).toBe("on-request");

    // A file that already holds every entry, in the dotted forms and with a multi-line array,
    // comes back byte-identical.
    const complete = text(
      "# The consumer's own comment.",
      "model_auto_compact_token_limit = 300000",
      'default_permissions = "bkit"',
      'approval_policy = "on-request"',
      'approvals_reviewer = "auto_review"',
      "",
      "[permissions.bkit]",
      'extends = ":workspace"',
      "network.enabled = true",
      "",
      "[permissions.bkit.filesystem]",
      '"~/.cache/bkit" = "write"',
      '"~/.local/share/direnv/allow" = "write"',
      "",
      '[permissions.bkit.filesystem.":workspace_roots"]',
      '".git" = "write"',
      '".git/hooks" = "read"',
      "",
      SERENA_SERVER,
      "",
      PLUGIN_HEADER,
      ...TOOLS.map((tool) => `${tool}.approval_mode = "approve"`),
    );
    expect(mergeCodexConfigToml(complete)).toBe(complete);
  });

  it("strips only bkit keys and tables on uninstall and returns null when empty", () => {
    expect(stripCodexConfigToml(mergeCodexConfigToml(null))).toBeNull();

    const consumer = text(
      "model_auto_compact_token_limit = 300000",
      'approvals_reviewer = "user"',
      "",
      GITHUB_SERVER,
      "",
      SERENA_SERVER,
      "",
      "[permissions.mine]",
      'extends = ":workspace"',
      "network.enabled = false",
    );
    const stripped = stripCodexConfigToml(mergeCodexConfigToml(consumer));

    expect(stripped).not.toBeNull();
    // The consumer's own profile stays, so bkit's selector becomes ":workspace".
    expect(entries(String(stripped))).toEqual({
      [at("default_permissions")]: ":workspace",
      ...entries(consumer),
    });
    expect(stripped).toContain(GITHUB_SERVER);
    expect(stripped).toContain(SERENA_SERVER);
    expect(stripped).not.toContain("[permissions.bkit");
    expect(stripped).not.toContain(PLUGIN);
  });

  it("keeps approvals_reviewer and codex_app plugin tool approvals verbatim and writes no absolute path", () => {
    const otherPlugin = ['[plugins."mine@local"]', "enabled = true"].join("\n");
    const existing = [
      PLUGIN_HEADER,
      'create_thread.approval_mode = "approve"',
      'list_threads.approval_mode = "prompt"',
    ];
    const stricter = [PLUGIN_HEADER, 'create_thread.approval_mode = "prompt"'];
    const cases = [
      { consumer: null, kept: [] as string[] },
      {
        consumer: text(...existing, "", otherPlugin),
        kept: [...existing, otherPlugin],
      },
      {
        consumer: text('approvals_reviewer = "user"', "", ...stricter),
        kept: ['approvals_reviewer = "user"', ...stricter],
      },
    ];

    for (const { consumer, kept } of cases) {
      const merged = mergeCodexConfigToml(consumer);
      const found = entries(merged);

      for (const line of kept) expect(merged).toContain(line);
      const held = entriesHeld(consumer);
      expect(found).toMatchObject(held);
      expect(found[at("approvals_reviewer")]).toBe(held[at("approvals_reviewer")]);
      const paths = Object.keys(found).map((key) => JSON.parse(key) as string[]);
      expect(paths.length).toBeGreaterThan(0);
      expect(paths.filter((p) => p[0] === "mcp_servers")).toEqual([]);
      expect(paths.filter((p) => p.includes("workspace_roots"))).toEqual([]);
      expect(merged).not.toContain("[mcp_servers.codex_app]");
      expect(merged).not.toMatch(/["'](?:\/|[A-Za-z]:\\)/);
    }
  });

  it("writes the four codex_app tool approvals once, keeps a stricter consumer value, and strips only bkit entries", () => {
    const fresh = mergeCodexConfigToml(null);
    for (const tool of TOOLS) {
      expect(entries(fresh)[toolMode(tool)]).toBe("approve");
      expect(fresh.split(tool)).toHaveLength(2);
    }

    const consumer = text(
      PLUGIN_HEADER,
      'send_message_to_thread.approval_mode = "prompt"',
      'attach_worktree.approval_mode = "approve"',
      'list_threads.approval_mode = "approve"',
    );
    const merged = mergeCodexConfigToml(consumer);
    const found = entries(merged);

    expect(found[toolMode("send_message_to_thread")]).toBe("prompt");
    for (const tool of ["create_thread", "attach_worktree", "set_thread_archived"]) {
      expect(found[toolMode(tool)]).toBe("approve");
    }
    for (const tool of TOOLS) expect(merged.split(tool)).toHaveLength(2);
    // Each approval is per tool: nothing approves the whole server.
    expect(merged).not.toContain("default_tools_approval_mode");
    expect(mergeCodexConfigToml(merged)).toBe(merged);

    const left = entries(String(stripCodexConfigToml(merged)));
    expect(left[toolMode("send_message_to_thread")]).toBe("prompt");
    expect(left[toolMode("list_threads")]).toBe("approve");
    expect(left[toolMode("create_thread")]).toBeUndefined();
    expect(left[toolMode("set_thread_archived")]).toBeUndefined();
  });

  it("writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key", () => {
    const fresh = entries(mergeCodexConfigToml(null));
    expect(fresh[CACHE_GRANT]).toBe("write");
    expect(fresh[DIRENV_GRANT]).toBe("write");

    const npm = at("permissions", "bkit", "filesystem", "~/.npm");
    const packageCache = text("[permissions.bkit.filesystem]", '"~/.npm" = "write"');
    const added = mergeCodexConfigToml(packageCache);
    expect(entries(added)).toEqual({ ...MANAGED, [npm]: "write" });
    // Nothing selects the profile after the strip, so the consumer's own key in it leaves too.
    expect(stripCodexConfigToml(added)).toBeNull();

    const stricter = text(
      "[permissions.bkit.filesystem]",
      '"~/.cache/bkit" = "read"',
      '"~/.npm" = "write"',
    );
    const merged = mergeCodexConfigToml(stricter);
    expect(entries(merged)).toEqual({ ...MANAGED, [CACHE_GRANT]: "read", [npm]: "write" });
    expect(mergeCodexConfigToml(merged)).toBe(merged);
    expect(stripCodexConfigToml(merged)).toBeNull();
  });

  it("merges beside root dotted keys and existing tables without defining a table twice", () => {
    const newTables = [
      '[permissions.bkit.filesystem.":workspace_roots"]',
      '".git" = "write"',
      '".git/hooks" = "read"',
      "",
      PLUGIN_HEADER,
      ...TOOLS.map((tool) => `${tool}.approval_mode = "approve"`),
    ];

    const dottedBesideSubTable = text(
      'permissions.bkit.extends = ":workspace"',
      "",
      "[permissions.bkit.filesystem]",
      '"~/.npm" = "write"',
    );
    expect(mergeCodexConfigToml(dottedBesideSubTable)).toBe(
      text(
        'permissions.bkit.extends = ":workspace"',
        'default_permissions = "bkit"',
        'approval_policy = "on-request"',
        "permissions.bkit.network.enabled = true",
        "",
        "[permissions.bkit.filesystem]",
        '"~/.npm" = "write"',
        '"~/.cache/bkit" = "write"',
        '"~/.local/share/direnv/allow" = "write"',
        "",
        ...newTables,
      ),
    );

    const dottedBesideProfileTable = text(
      'permissions.mine.extends = ":workspace"',
      "",
      "[permissions.bkit]",
    );
    expect(mergeCodexConfigToml(dottedBesideProfileTable)).toBe(
      text(
        'permissions.mine.extends = ":workspace"',
        'default_permissions = "bkit"',
        'approval_policy = "on-request"',
        "",
        "[permissions.bkit]",
        'extends = ":workspace"',
        "network.enabled = true",
        "",
        "[permissions.bkit.filesystem]",
        '"~/.cache/bkit" = "write"',
        '"~/.local/share/direnv/allow" = "write"',
        "",
        ...newTables,
      ),
    );

    // A table bkit needs that is already written as a value gets no second definition.
    const inlineNetwork = text("[permissions.bkit]", "network = { enabled = false }");
    const merged = mergeCodexConfigToml(inlineNetwork);
    expect(merged).toContain("network = { enabled = false }");
    expect(merged).not.toContain("network.enabled");
    expect(merged).not.toContain("[permissions.bkit.network]");
    expect(entries(merged)[at("permissions", "bkit", "extends")]).toBe(":workspace");
  });

  it("keeps a leading byte order mark at the start through merge, second merge and strip", () => {
    const BOM = "\uFEFF";
    const plain = text(GITHUB_SERVER);

    const merged = mergeCodexConfigToml(`${BOM}${plain}`);
    expect(merged).toBe(`${BOM}${mergeCodexConfigToml(plain)}`);
    expect(mergeCodexConfigToml(merged)).toBe(merged);
    expect(stripCodexConfigToml(merged)).toBe(`${BOM}${plain}`);
    expect(stripCodexConfigToml(`${BOM}${mergeCodexConfigToml(null)}`)).toBeNull();
  });

  it("keeps a profile name the consumer chose in default_permissions and extends through merge and strip", () => {
    const ownDefault = text(
      'default_permissions = "locked"',
      "",
      "[permissions.locked]",
      'extends = ":read-only"',
    );
    const ownExtends = text("[permissions.bkit]", 'extends = "locked"');
    const cases = [
      { consumer: ownDefault, key: at("default_permissions"), value: "locked" },
      { consumer: ownExtends, key: at("permissions", "bkit", "extends"), value: "locked" },
      // The stricter approval policy stays too.
      {
        consumer: text('approval_policy = "untrusted"'),
        key: at("approval_policy"),
        value: "untrusted",
      },
    ];

    for (const { consumer, key, value } of cases) {
      const merged = mergeCodexConfigToml(consumer);
      expect(entries(merged)[key]).toBe(value);
      expect(entriesHeld(stripCodexConfigToml(merged))).toEqual(
        outsideProfileOf(entries(consumer)),
      );
    }

    // A built-in name looser than bkit's is still replaced.
    const builtIn = mergeCodexConfigToml(text('default_permissions = ":danger-full-access"'));
    expect(entries(builtIn)[at("default_permissions")]).toBe("bkit");
  });

  it("leaves a linked config file or .codex folder unchanged with one warning", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-codex-link-"));
    const body = 'approval_policy = "never"\n';
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      /** A project and a folder outside it to link into, both inside `tmp`. */
      const setup = (name: string): { project: string; outside: string } => {
        const project = path.join(tmp, name, "project");
        const outside = path.join(tmp, name, "outside");
        fs.mkdirSync(project, { recursive: true });
        fs.mkdirSync(outside, { recursive: true });
        return { project, outside };
      };

      const linkedFile = setup("file");
      const fileTarget = path.join(linkedFile.outside, "config.toml");
      fs.writeFileSync(fileTarget, body);
      fs.mkdirSync(path.join(linkedFile.project, ".codex"));
      const fileLink = path.join(linkedFile.project, CODEX_CONFIG_RELPATH);
      fs.symlinkSync(fileTarget, fileLink);

      const linkedFolder = setup("folder");
      const folderTarget = path.join(linkedFolder.outside, "config.toml");
      fs.writeFileSync(folderTarget, body);
      const folderLink = path.join(linkedFolder.project, ".codex");
      fs.symlinkSync(linkedFolder.outside, folderLink, "dir");

      const dangling = setup("dangling");
      const missingTarget = path.join(dangling.outside, "config.toml");
      fs.mkdirSync(path.join(dangling.project, ".codex"));
      const danglingLink = path.join(dangling.project, CODEX_CONFIG_RELPATH);
      fs.symlinkSync(missingTarget, danglingLink);

      const cases = [
        { project: linkedFile.project, link: fileLink, target: fileTarget, held: body },
        { project: linkedFolder.project, link: folderLink, target: folderTarget, held: body },
        { project: dangling.project, link: danglingLink, target: missingTarget, held: null },
      ];
      for (const { project, link, target, held } of cases) {
        warn.mockClear();

        const result = writeCodexConfigToml(project, false);

        expect(result, link).toEqual({ path: CODEX_CONFIG_RELPATH, wrote: false });
        expect(readIfPresent(target), link).toBe(held);
        expect(fs.lstatSync(link).isSymbolicLink(), link).toBe(true);
        expect(warn, link).toHaveBeenCalledTimes(1);
        expect(String(warn.mock.calls[0]?.[0]), link).toContain(CODEX_CONFIG_RELPATH);
        expect(String(warn.mock.calls[0]?.[0]), link).toContain("left unchanged");
      }
    } finally {
      warn.mockRestore();
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it("adds no codex_app tool approval under a stricter server-wide approval mode", () => {
    const serverHeader = `[plugins."${PLUGIN}".mcp_servers.codex_app]`;
    const others = without(...TOOLS.map(toolMode));
    const stricter = [
      text(serverHeader, 'default_tools_approval_mode = "prompt"'),
      text(serverHeader, "default_tools_approval_mode = 'writes'"),
      text(serverHeader, 'default_tools_approval_mode = "auto"'),
      // Any value other than "approve" counts, known to bkit or not.
      text(serverHeader, 'default_tools_approval_mode = "some-later-mode"'),
      text(`[plugins."${PLUGIN}".mcp_servers]`, 'codex_app.default_tools_approval_mode = "prompt"'),
      text(
        serverHeader,
        'default_tools_approval_mode = "prompt"',
        "",
        PLUGIN_HEADER,
        'list_threads.approval_mode = "approve"',
      ),
    ];

    for (const consumer of stricter) {
      const merged = mergeCodexConfigToml(consumer);

      expect(entries(merged), consumer).toEqual({ ...others, ...entries(consumer) });
      expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
      expect(drifts(merged), consumer).toBe(false);
    }

    // The consumer's own line that equals bkit's approval leaves on uninstall too, which only
    // makes the config stricter.
    const serverMode = text(serverHeader, 'default_tools_approval_mode = "prompt"');
    const ownTool = text(serverMode, PLUGIN_HEADER, 'create_thread.approval_mode = "approve"');
    const stripped = stripCodexConfigToml(mergeCodexConfigToml(ownTool));
    expect(entries(String(stripped))).toEqual(entries(serverMode));

    // A server-wide "approve" is not stricter.
    const approving = text(serverHeader, 'default_tools_approval_mode = "approve"');
    expect(entries(mergeCodexConfigToml(approving))).toEqual({
      ...MANAGED,
      ...entries(approving),
    });
  });

  it("strips a single-quoted bkit selector together with the profile it names", () => {
    const merged = mergeCodexConfigToml(text("default_permissions = 'bkit'"));
    expect(merged).toContain("default_permissions = 'bkit'");

    expect(stripCodexConfigToml(merged)).toBeNull();
    expect(stripCodexConfigToml(text("default_permissions = 'bkit'"))).toBeNull();

    const beside = mergeCodexConfigToml(text('model = "x"', "default_permissions = 'bkit'"));
    expect(stripCodexConfigToml(beside)).toBe(text('model = "x"'));
  });

  it("keeps the bkit profile while a consumer profile extends it", () => {
    const profile = Object.fromEntries(
      Object.entries(MANAGED).filter(([key]) => key.startsWith('["permissions","bkit",')),
    );
    const referrers = [
      text("[permissions.mine]", 'extends = "bkit"'),
      text("[permissions.mine]", "extends = 'bkit'"),
      text('permissions.mine.extends = "bkit"'),
      text("[profiles.ci]", 'default_permissions = "bkit"'),
    ];

    for (const consumer of referrers) {
      const stripped = String(stripCodexConfigToml(mergeCodexConfigToml(consumer)));

      // The profile stays whole, so bkit's selector becomes ":workspace"; its approval policy
      // and tool approvals leave.
      expect(entries(stripped), consumer).toEqual({
        [at("default_permissions")]: ":workspace",
        ...profile,
        ...entries(consumer),
      });
      expect(stripCodexConfigToml(stripped), consumer).toBe(stripped);
    }
  });

  it("adds no network or write grant to a bkit profile that extends read-only", () => {
    const outsideProfile = without(
      ...Object.keys(MANAGED).filter((key) => key.startsWith('["permissions","bkit",')),
    );
    const extendsLines = [
      'extends = ":read-only"',
      "extends = ':read-only'",
      // A profile name of the consumer's own is covered the same way.
      'extends = "locked"',
    ];
    const profiles = [
      ...extendsLines.map((line) => text("[permissions.bkit]", line)),
      text('permissions.bkit.extends = ":read-only"'),
      // The consumer's own entries of such a profile.
      ...extendsLines.map((line) =>
        text(
          "[permissions.bkit]",
          line,
          "network.enabled = true",
          "",
          "[permissions.bkit.filesystem]",
          '"~/.cache/bkit" = "write"',
        ),
      ),
    ];

    for (const consumer of profiles) {
      const merged = mergeCodexConfigToml(consumer);

      expect(entries(merged), consumer).toEqual({ ...outsideProfile, ...entries(consumer) });
      expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
      expect(drifts(merged), consumer).toBe(false);
      // Uninstall removes every entry with bkit's value, the consumer's own included, and
      // the whole profile that nothing selects any more.
      expect(entriesHeld(stripCodexConfigToml(merged)), consumer).toEqual(
        outsideProfileOf(notBkits(consumer)),
      );
    }
  });

  it("adds no write grant below a folder the consumer denied or made read-only", () => {
    const filesystem = (...lines: string[]): string =>
      text("[permissions.bkit.filesystem]", ...lines);
    const workspace = (line: string): string =>
      text('[permissions.bkit.filesystem.":workspace_roots"]', line);
    const hooks = at("permissions", "bkit", "filesystem", ":workspace_roots", ".git/hooks");
    const cases = [
      { consumer: filesystem('"~/.cache" = "deny"'), covered: [CACHE_GRANT] },
      { consumer: filesystem('"~/.cache" = "read"'), covered: [CACHE_GRANT] },
      { consumer: filesystem("'~/.cache' = 'none'"), covered: [CACHE_GRANT] },
      { consumer: filesystem('"~/.local/share" = "deny"'), covered: [DIRENV_GRANT] },
      { consumer: filesystem('"~" = "read"'), covered: [CACHE_GRANT, DIRENV_GRANT] },
      // Only the nearest key above a path decides.
      {
        consumer: filesystem('"~" = "deny"', '"~/.cache" = "write"'),
        covered: [DIRENV_GRANT],
      },
      // A name that only starts the same way is not a folder above the path.
      { consumer: filesystem('"~/.ca" = "deny"'), covered: [] },
      // The consumer's own grant below the closed folder stays through the merge.
      {
        consumer: filesystem('"~/.cache" = "deny"', '"~/.cache/bkit" = "write"'),
        covered: [],
      },
      { consumer: workspace('".git" = "deny"'), covered: [hooks] },
      { consumer: workspace('".git" = "read"'), covered: [hooks] },
    ];

    for (const { consumer, covered } of cases) {
      const merged = mergeCodexConfigToml(consumer);

      expect(entries(merged), consumer).toEqual({ ...without(...covered), ...entries(consumer) });
      expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
      expect(drifts(merged), consumer).toBe(false);
      expect(entriesHeld(stripCodexConfigToml(merged)), consumer).toEqual(
        outsideProfileOf(notBkits(consumer)),
      );
    }
  });

  it("strips every entry that holds bkit's value after the consumer tightened a setting", () => {
    const merged = mergeCodexConfigToml(null);
    const serverMode = text(
      `[plugins."${PLUGIN}".mcp_servers.codex_app]`,
      'default_tools_approval_mode = "prompt"',
    );
    const filesystem = "[permissions.bkit.filesystem]\n";
    const cases = [
      {
        tightened: `${merged}\n${serverMode}`,
        left: entries(serverMode),
      },
      {
        tightened: merged.replace(filesystem, `${filesystem}"~/.cache" = "deny"\n`),
        left: { [at("permissions", "bkit", "filesystem", "~/.cache")]: "deny" },
      },
      {
        tightened: merged.replace('extends = ":workspace"', 'extends = ":read-only"'),
        left: { [at("permissions", "bkit", "extends")]: ":read-only" },
      },
    ];

    for (const { tightened, left } of cases) {
      // The tightening is in the file, beside every entry bkit wrote.
      expect(entries(tightened)).toEqual({ ...MANAGED, ...left });

      expect(entriesHeld(stripCodexConfigToml(tightened)), tightened).toEqual(
        outsideProfileOf(left),
      );
    }
  });

  it("adds no write grant below a folder closed in an inline table or by an unknown value", () => {
    const filesystem = (...lines: string[]): string =>
      text("[permissions.bkit.filesystem]", ...lines);
    const cases = [
      { consumer: filesystem('"~/.cache" = { "." = "deny" }'), covered: [CACHE_GRANT] },
      { consumer: filesystem('"~" = { "." = "deny" }'), covered: [CACHE_GRANT, DIRENV_GRANT] },
      // Any value other than "write" counts, known to bkit or not.
      { consumer: filesystem('"~/.cache" = "some-later-mode"'), covered: [CACHE_GRANT] },
      { consumer: filesystem('"~" = "some-later-mode"'), covered: [CACHE_GRANT, DIRENV_GRANT] },
      // "write" on the nearest key still lets bkit add its entry.
      { consumer: filesystem('"~/.cache" = "write"'), covered: [] },
      {
        consumer: filesystem('"~" = { "." = "deny" }', '"~/.cache" = "write"'),
        covered: [DIRENV_GRANT],
      },
    ];

    for (const { consumer, covered } of cases) {
      const merged = mergeCodexConfigToml(consumer);

      expect(entries(merged), consumer).toEqual({ ...without(...covered), ...entries(consumer) });
      expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
      expect(drifts(merged), consumer).toBe(false);
      expect(entriesHeld(stripCodexConfigToml(merged)), consumer).toEqual(
        outsideProfileOf(entries(consumer)),
      );
    }
  });

  it("removes the whole bkit profile unless a remaining line names it", () => {
    const project = text('model = "x"', "", GITHUB_SERVER);
    const merged = mergeCodexConfigToml(project);
    const filesystem = "[permissions.bkit.filesystem]\n";
    const npm = '"~/.npm" = "write"';
    const edits = [
      merged.replace(filesystem, `${filesystem}${npm}\n`),
      merged.replace('".git" = "write"', '".git" = "read"'),
      merged.replace("network.enabled = true", "network.enabled = false"),
    ];

    for (const edited of edits) {
      expect(edited).not.toBe(merged);

      const stripped = stripCodexConfigToml(edited);

      expect(stripped, edited).not.toContain("[permissions.bkit.filesystem]");
      expect(stripped, edited).toBe(project);
    }

    // The project's own lines in the profile leave in every form, empty headers included.
    const outside = text("[permissions.bkitten]", 'extends = ":workspace"');
    const ownProfiles = [
      text(
        'model = "x"',
        "",
        "[permissions.bkit]",
        "",
        "[permissions.bkit.network.domains]",
        '"example.com" = "allow"',
        "",
        outside.trimEnd(),
      ),
      text('model = "x"', 'permissions.bkit.description = "mine"', "", outside.trimEnd()),
      text('model = "x"', "", "[permissions.bkit.filesystem]", "", outside.trimEnd()),
    ];
    for (const consumer of ownProfiles) {
      expect(stripCodexConfigToml(consumer), consumer).toBe(
        text('model = "x"', "", outside.trimEnd()),
      );
    }
    expect(stripCodexConfigToml(text("[permissions.bkit]"))).toBeNull();
    expect(stripCodexConfigToml(text("[permissions.bkit.filesystem]", npm))).toBeNull();

    // A file with neither the profile nor bkit's values stays byte-identical.
    const untouched = `\n# mine\nmodel = "x"\n\n\n${outside}\n`;
    expect(stripCodexConfigToml(untouched)).toBe(untouched);

    // Control: a remaining line extends bkit, so the profile stays whole.
    const referrer = text(
      'default_permissions = "mine"',
      "",
      "[permissions.mine]",
      'extends = "bkit"',
    );
    const selected = mergeCodexConfigToml(referrer)
      .replace(filesystem, `${filesystem}${npm}\n`)
      .replace('".git" = "write"', '".git" = "read"')
      .replace("network.enabled = true", "network.enabled = false");
    const profile = Object.fromEntries(
      Object.entries(entries(selected)).filter(([key]) => inProfile(key)),
    );
    expect(profile[at("permissions", "bkit", "filesystem", "~/.npm")]).toBe("write");
    expect(entriesHeld(stripCodexConfigToml(selected))).toEqual({
      ...profile,
      ...entries(referrer),
    });
  });

  it("removes the comment lines inside the bkit profile and keeps the ones outside it", () => {
    const project = text('model = "x"', "", GITHUB_SERVER);
    const merged = mergeCodexConfigToml(project);
    const filesystem = "[permissions.bkit.filesystem]\n";
    const commented = merged.replace(
      filesystem,
      `${filesystem}# our package cache\n"~/.npm" = "write"\n`,
    );
    expect(commented).not.toBe(merged);
    expect(stripCodexConfigToml(commented)).toBe(project);
    expect(stripCodexConfigToml(mergeCodexConfigToml(null))).toBeNull();
    expect(
      stripCodexConfigToml(mergeCodexConfigToml(null).replace(filesystem, `${filesystem}# c\n`)),
    ).toBeNull();

    // A comment between two profile headers is inside the profile; one above the next
    // header outside it stays.
    const consumer = text(
      'model = "x"',
      "",
      "# above the profile",
      "[permissions.bkit]",
      'description = "mine"',
      "# between the profile tables",
      "",
      "[permissions.bkit.filesystem]",
      "# above an entry",
      '"~/.npm" = "write"',
      "",
      "# above the next table",
      "[permissions.bkitten]",
      'extends = ":workspace"',
    );
    expect(stripCodexConfigToml(consumer)).toBe(
      text(
        'model = "x"',
        "",
        "# above the profile",
        "",
        "# above the next table",
        "[permissions.bkitten]",
        'extends = ":workspace"',
      ),
    );
  });

  it("selects :workspace again when the strip leaves a profile that bkit's selector covered", () => {
    const own = (selector: string, base: string): string =>
      text(
        `default_permissions = "${selector}" # which profile`,
        "",
        "[permissions.mine]",
        `extends = "${base}"`,
      );

    // The project's own ":workspace" stays through the merge and the strip.
    const independent = own(":workspace", ":workspace");
    const merged = mergeCodexConfigToml(independent);
    expect(entries(merged)[at("default_permissions")]).toBe(":workspace");
    expect(stripCodexConfigToml(merged)).toBe(independent);
    expect(stripCodexConfigToml(independent)).toBe(independent);

    // Without a selector the merge selects "bkit", and the strip writes ":workspace" for the
    // profile that stays. A further merge leaves that line alone.
    const unselected = text("[permissions.mine]", 'extends = ":workspace"');
    const selecting = mergeCodexConfigToml(unselected);
    expect(entries(selecting)[at("default_permissions")]).toBe("bkit");
    const left = String(stripCodexConfigToml(selecting));
    expect(left).toContain('default_permissions = ":workspace"\n');
    expect(entries(left)).toEqual({
      [at("default_permissions")]: ":workspace",
      ...entries(unselected),
    });
    const again = mergeCodexConfigToml(left);
    expect(again).toContain('default_permissions = ":workspace"\n');
    expect(entries(again)).toEqual({ ...MANAGED, ...entries(left) });
    expect(mergeCodexConfigToml(again)).toBe(again);
    expect(drifts(again)).toBe(false);
    expect(stripCodexConfigToml(again)).toBe(left);

    // A profile that extends bkit keeps the whole bkit profile, and the file needs a selector too.
    const extending = own(":workspace", "bkit");
    const stripped = String(stripCodexConfigToml(mergeCodexConfigToml(extending)));
    const profile = Object.fromEntries(Object.entries(MANAGED).filter(([key]) => inProfile(key)));
    expect(entries(stripped)).toEqual({ ...profile, ...entries(extending) });
    expect(stripCodexConfigToml(stripped)).toBe(stripped);

    // Control: no other profile is left, so no selector line of bkit's is either.
    const bare = text(GITHUB_SERVER);
    expect(entriesHeld(stripCodexConfigToml(mergeCodexConfigToml(bare)))).toEqual(
      entries(GITHUB_SERVER),
    );
    // The project's own line stays, also with no other profile left.
    const alone = text('default_permissions = ":workspace"', "", GITHUB_SERVER);
    expect(stripCodexConfigToml(mergeCodexConfigToml(alone))).toBe(alone);

    // Control: the project selects its own profile, so nothing of it changes.
    const selected = own("mine", ":workspace");
    expect(stripCodexConfigToml(mergeCodexConfigToml(selected))).toBe(selected);
  });

  it("adds no bkit profile while a project uses Codex's older sandbox settings", () => {
    const profile = [
      at("default_permissions"),
      at("permissions", "bkit", "extends"),
      at("permissions", "bkit", "network", "enabled"),
      at("permissions", "bkit", "filesystem", ":workspace_roots", ".git"),
      at("permissions", "bkit", "filesystem", ":workspace_roots", ".git/hooks"),
      CACHE_GRANT,
      DIRENV_GRANT,
    ];
    const older = [
      text('sandbox_mode = "read-only"'),
      text('sandbox_mode = "danger-full-access"'),
      text("sandbox_mode = 'workspace-write'"),
      text("[sandbox_workspace_write]", "network_access = false"),
      text("sandbox_workspace_write.network_access = false"),
      text("sandbox_workspace_write = { network_access = false }"),
      text('"sandbox_mode" = "read-only"'),
      text("'sandbox_workspace_write'.network_access = false"),
      text('["sandbox_workspace_write"]', "network_access = false"),
      text('sandbox_mode = "read-only"', "", "[permissions.bkit.filesystem]", '"~/.npm" = "write"'),
    ];

    for (const consumer of older) {
      const merged = mergeCodexConfigToml(consumer);

      // approval_policy and the four codex_app approvals still arrive.
      expect(entries(merged), consumer).toEqual({ ...without(...profile), ...entries(consumer) });
      expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
      expect(drifts(merged), consumer).toBe(false);
    }

    // A file that selects a profile, or holds the names elsewhere, merges as before.
    for (const consumer of [
      text('sandbox_mode = "read-only"', 'default_permissions = "bkit"'),
      text(
        'default_permissions = "work"',
        "",
        "[sandbox_workspace_write]",
        "network_access = true",
      ),
      text("[profiles.ci]", 'sandbox_mode = "read-only"'),
      text("[profiles.ci.sandbox_workspace_write]", "network_access = false"),
      text('# sandbox_mode = "read-only"', "# [sandbox_workspace_write]"),
      text("instructions = 'set sandbox_mode = \"read-only\"'"),
    ]) {
      const merged = mergeCodexConfigToml(consumer);

      expect(entries(merged), consumer).toEqual({ ...MANAGED, ...entries(consumer) });
      expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
      expect(drifts(merged), consumer).toBe(false);
    }

    const multiline = text('instructions = """', 'sandbox_mode = "read-only"', '"""');
    expect(mergeCodexConfigToml(multiline)).toContain('default_permissions = "bkit"');
  });

  it("selects no bkit profile while the project writes permissions as an inline table", () => {
    const inline = 'permissions = { mine = { extends = ":workspace" } }';
    // The selector and the whole bkit profile: the file has no place to define it.
    const absent = [at("default_permissions"), ...Object.keys(MANAGED).filter(inProfile)];
    const consumers = [
      text('default_permissions = ":workspace"', inline),
      // A selector the merge would otherwise replace.
      text('default_permissions = ":danger-full-access"', inline),
      // No selector: none is added.
      text(inline),
      text(inline, "", GITHUB_SERVER),
    ];

    for (const consumer of consumers) {
      const merged = mergeCodexConfigToml(consumer);

      // approval_policy and the four codex_app approvals still arrive.
      expect(entries(merged), consumer).toEqual({ ...without(...absent), ...entries(consumer) });
      expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
      expect(drifts(merged), consumer).toBe(false);
    }

    // Control: an inline table named permissions inside another table changes nothing.
    const nested = text("[profiles.ci]", inline);
    const merged = mergeCodexConfigToml(nested);

    expect(entries(merged)).toEqual({ ...MANAGED, ...entries(nested) });
    expect(mergeCodexConfigToml(merged)).toBe(merged);
    expect(drifts(merged)).toBe(false);
  });

  it("keeps a project's own :workspace selection through merge and strip", () => {
    const own = ["[permissions.mine]", 'extends = ":workspace"', "network.enabled = false"];

    for (const line of [
      'default_permissions = ":workspace"',
      "default_permissions = ':workspace'",
    ]) {
      for (const consumer of [text(line), text(line, "", GITHUB_SERVER), text(line, "", ...own)]) {
        const merged = mergeCodexConfigToml(consumer);

        expect(merged, consumer).toContain(`${line}\n`);
        // The bkit profile is still added; it applies only when the project selects it.
        expect(entries(merged), consumer).toEqual({ ...MANAGED, ...entries(consumer) });
        expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
        expect(drifts(merged), consumer).toBe(false);
        expect(stripCodexConfigToml(merged), consumer).toBe(consumer);
        expect(stripCodexConfigToml(consumer), consumer).toBe(consumer);
      }
    }

    // Control: a file without a selector still gets "bkit".
    const unselected = mergeCodexConfigToml(text(GITHUB_SERVER));
    expect(entries(unselected)[at("default_permissions")]).toBe("bkit");
  });
});
