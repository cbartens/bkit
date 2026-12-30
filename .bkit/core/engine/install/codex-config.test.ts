// install/codex-config.test.ts — the non-destructive merge and strip of the project
// `.codex/config.toml`.

import { describe, expect, it } from "vitest";
import { mergeCodexConfigToml, stripCodexConfigToml } from "./codex-config";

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
    expect(entries(String(stripped))).toEqual(entries(consumer));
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
    expect(entries(String(stripCodexConfigToml(added)))).toEqual({ [npm]: "write" });

    const stricter = text(
      "[permissions.bkit.filesystem]",
      '"~/.cache/bkit" = "read"',
      '"~/.npm" = "write"',
    );
    const merged = mergeCodexConfigToml(stricter);
    expect(entries(merged)).toEqual({ ...MANAGED, [CACHE_GRANT]: "read", [npm]: "write" });
    expect(mergeCodexConfigToml(merged)).toBe(merged);
    expect(entries(String(stripCodexConfigToml(merged)))).toEqual({
      [CACHE_GRANT]: "read",
      [npm]: "write",
    });
  });
});
