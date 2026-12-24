// checks/after/host-permissions.jsonc.test.ts — the user-level OpenCode file is found under both
// names (`opencode.jsonc`, `opencode.json`) and a file with comments or trailing commas parses.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { detectUserHostSettings } from "./host-permissions";

const OTHER_ENV = [
  "BKIT_CLAUDE_USER_CONFIG",
  "BKIT_CODEX_USER_CONFIG",
  "BKIT_CURSOR_USER_CONFIG",
  "BKIT_ANTIGRAVITY_USER_CONFIG",
] as const;

const JSONC = `{
  // fetch tools
  "permission": {
    "webfetch": { "*": "ask" /* every host */ },
  },
}
`;

let home: string;
let saved: Record<string, string | undefined>;

beforeEach(() => {
  home = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-host-perms-jsonc-"));
  const keys = [...OTHER_ENV, "BKIT_OPENCODE_USER_CONFIG", "HOME"];
  saved = Object.fromEntries(keys.map((k) => [k, process.env[k]]));
  for (const key of OTHER_ENV) process.env[key] = path.join(home, `${key}.missing`);
  delete process.env["BKIT_OPENCODE_USER_CONFIG"];
  process.env["HOME"] = home;
  fs.mkdirSync(path.join(home, ".config", "opencode"), { recursive: true });
});

afterEach(() => {
  for (const [key, value] of Object.entries(saved)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  fs.rmSync(home, { recursive: true, force: true });
});

describe("host-permissions OpenCode user file", () => {
  it("reads a V2 permissions ask rule from opencode.jsonc with comments and a trailing comma", () => {
    const file = path.join(home, ".config", "opencode", "opencode.jsonc");
    const body = `{
  // V2 rules
  "permissions": [
    { "action": "shell", "resource": "git push *", "effect": "ask" /* ask first */ },
  ],
}
`;
    fs.writeFileSync(file, body);

    const findings = detectUserHostSettings();

    expect(findings).toHaveLength(1);
    expect(findings[0]?.severity).toBe("advisory");
    expect(findings[0]?.detect).toContain(file);
    expect(findings[0]?.detect).toContain("holds 1 ask rule: shell.git push *: ask");
    expect(fs.readFileSync(file, "utf-8")).toBe(body);
  });

  it("reads an ask rule from opencode.jsonc with comments and a trailing comma", () => {
    fs.writeFileSync(path.join(home, ".config", "opencode", "opencode.jsonc"), JSONC);
    const findings = detectUserHostSettings();
    expect(findings).toHaveLength(1);
    expect(findings[0]?.detect).toContain("opencode.jsonc");
    expect(findings[0]?.detect).toContain("webfetch.*: ask");
  });

  it("reads an ask rule from opencode.json when no opencode.jsonc exists", () => {
    fs.writeFileSync(
      path.join(home, ".config", "opencode", "opencode.json"),
      JSON.stringify({ permission: { bash: { "git push *": "ask" } } }),
    );
    const findings = detectUserHostSettings();
    expect(findings).toHaveLength(1);
    expect(findings[0]?.detect).toContain("opencode.json");
    expect(findings[0]?.detect).toContain("bash.git push *: ask");
  });

  it("keeps comment markers inside string values", () => {
    fs.writeFileSync(
      path.join(home, ".config", "opencode", "opencode.jsonc"),
      '{ // note\n "permission": { "bash": { "curl http://x/*": "ask" } }\n}\n',
    );
    const findings = detectUserHostSettings();
    expect(findings[0]?.detect).toContain("bash.curl http://x/*: ask");
  });

  it("reports nothing for a file that is not valid JSON even without comments", () => {
    fs.writeFileSync(path.join(home, ".config", "opencode", "opencode.jsonc"), "{ not json");
    expect(detectUserHostSettings()).toEqual([]);
  });
});
