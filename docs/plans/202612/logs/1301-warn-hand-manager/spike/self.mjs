// Throwaway: run INSIDE a host's own shell. Which chat does the shell name, does bkit's own locator
// agree, and what is that chat's compaction count right now?
// usage: node self.mjs <host> <label>      Prints fingerprints and counts only.
import { count, fp } from "./count.mjs";
await import(new URL("../../../../../../dist/commands/workflow/context.js", import.meta.url)); // first: the modules import each other
const { hostChat } = await import(new URL("../../../../../../dist/commands/workflow/run-facts.js", import.meta.url));
const VAR = { "claude-code": "CLAUDE_CODE_SESSION_ID", codex: "CODEX_THREAD_ID", opencode: "OPENCODE_SESSION_ID", cursor: "CURSOR_CONVERSATION_ID", antigravity: "ANTIGRAVITY_CONVERSATION_ID" };
const [, , host, label] = process.argv;
const id = process.env[VAR[host]];
const seen = hostChat(process.env);
console.log(label, JSON.stringify({
  idVariablesSet: Object.values(VAR).filter((v) => process.env[v]),
  shellChat: id ? fp(host, id) : null,
  hostChat: { platform: seen.platform, chat: seen.id ? fp(seen.platform, seen.id) : null },
  ...(id ? await count(host, id) : { count: null, reason: "no id in the shell" }),
}));
