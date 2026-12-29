// Throwaway spike probe (#1198): what the real engine hostChat() (built dist/) names in this shell.
// Prints the platform and whether an id was found, never the id itself.
// The registry is imported first because importing run-facts.js alone hits an import cycle.
import fs from "node:fs";
const root = new URL("../../../../../../", import.meta.url);
await import(new URL("dist/commands/registry.js", root).href);
const { hostChat } = await import(new URL("dist/commands/workflow/run-facts.js", root).href);
const chat = hostChat(process.env);
const rec = { label: process.argv[3] ?? "run", hostChat: chat ? { platform: chat.platform, idFound: true } : null };
fs.appendFileSync(process.argv[2], JSON.stringify(rec) + "\n");
console.log("hostchat written");
