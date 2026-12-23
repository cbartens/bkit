Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1234-owner-answer-chat-plan.md

**Q1 — Task 19 C2-4 [.bkit/core/engine/install/shell-permissions.ts:259]:** On OpenCode, in a direct chat or a workflow, some ways of writing the owner-answer command still record an answer as yours with no Allow prompt. The rows install writes only cover the program forms you chose for Task 10. The OpenCode guard stays silent outside a bkit-manage run, even though it recognises these forms as owner answers. Examples are `npx @cbartens/bkit`, `pnpm -s bkit`, `cd …;` in front, a `timeout` or `VAR=…` prefix, a quoted relative path, and `node "…/cli.js"`. Tasks 17 and 18 already add the relative `node_modules/.bin` path and the quoted `--by` value; this question is about the rest. The options: (a) add more row forms for every form the guard recognises, checked so the quote-only false prompts do not return; (b) have the OpenCode guard refuse, outside a bkit-manage run, an owner answer that no row matches, with a fix that names the plain form; (c) keep today's rows and list every form that runs with no prompt, per host, in `.bkit/core/.bkit/providers.md` § Guardrails. Do you accept the gap as it stands, or want a fix task, and if so with (a), (b) or (c)?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can choose: Task 10's direction set the row forms, and the plan keeps OpenCode's verdict "allowed outside a bkit-manage run", so (a) trades false prompts against coverage and (b) changes a verdict you set
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-20):
> (via the #1094 manager) To "My recommendation: B with (a), limited to the forms an honest agent writes": "ok"
> To "Sensitive files. Tasks 17 and 18 add rows to the host permission files and shell-permissions.ts": "ok"
> In this worker chat: "B, fix now"
