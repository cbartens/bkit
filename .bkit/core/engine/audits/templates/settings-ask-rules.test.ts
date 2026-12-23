// audits/templates/settings-ask-rules.test.ts — the shipped Claude settings carry no content-scoped
// curl/wget ask rule.

import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";
import { buildClaudeShellPermissions } from "../../install/shell-permissions";

// A content-scoped `ask` rule such as `Bash(curl:*)` forces a prompt in every permission
// mode, and a cloud session cannot answer one, so every `context=web` context-fetch block
// would stall on it.
describe("shipped settings carry no curl/wget ask rule", () => {
  const pkgRoot = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "..",
    "..",
    "..",
    "..",
    "..",
  );

  it(".claude/settings.json has no curl/wget ask row", () => {
    const doc = JSON.parse(
      fs.readFileSync(path.join(pkgRoot, ".claude/settings.json"), "utf-8"),
    ) as { permissions: { ask?: string[]; deny: string[] } };
    const ownerAnswerAsk = buildClaudeShellPermissions().ask;
    expect(ownerAnswerAsk.length).toBeGreaterThan(0);
    expect(ownerAnswerAsk.filter((row) => /^Bash\(\*/.test(row))).toEqual([]);
    expect(doc.permissions.ask).toEqual(ownerAnswerAsk);
    expect(doc.permissions.deny).toContain("Bash(sudo:*)");
  });

  it(".bkit/shared/.claude/settings.json has no ask rule and keeps the key-file Read rows under deny", () => {
    const doc = JSON.parse(
      fs.readFileSync(path.join(pkgRoot, ".bkit/shared/.claude/settings.json"), "utf-8"),
    ) as { permissions: { ask?: string[]; deny: string[] } };
    expect(doc.permissions.ask).toBeUndefined();
    expect(doc.permissions.deny).toContain("Read(./**/*.pem)");
    expect(doc.permissions.deny).toContain("Read(./**/id_rsa)");
  });
});
