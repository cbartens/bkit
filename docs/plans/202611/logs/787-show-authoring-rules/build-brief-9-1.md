# Brief: group 9 — OpenCode shell-edit parity (run 2)

Plan: Show authoring rules before every edit Implementation Plan

## Why and what

### Narrative

When an agent edits an agent-read file, I want the authoring reminder to appear before the edit, including edits made through shell commands or scripts. I want one general advisory across edit methods and supported hosts, keeping this change focused on reliable detection.

### Success Criteria

1. The shell check detects the script and command edit forms listed in the issue before execution, reporting exact targets where established and uncertainty elsewhere.
2. Known targets receive the existing per-file checklist and the same general authoring advisory used by edit tools, sharing the once-per-file warning record.
3. Scripts that might write to unknown targets receive a warning that their targets cannot be determined and authoring reads still apply. Clearly read-only commands are excluded.
4. Every supported host's edit tools are covered where hooks allow it; unavoidable gaps are documented with primary sources and the observed delivery boundary.
5. Consumer installs receive the hook improvements and applicable rules/header pointers. File-type-specific advisories are recorded as future work.

### Out of Scope

These exclusions are design non-goals, not required acceptance work. Existing ledger rows are reused.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| File-type-specific selection/quotation | The accepted general advisory meets the contract without selecting sections. | `787-file-type-specific-authoring-advisories`; separate owner-approved feature. |
| New shell blocking/confirmation | The accepted shell reminder is advisory; stronger existing safeguards are preserved. | `787-no-new-shell-blocking`; separate authorization policy. |
| New after-edit or diff checks | Detection before execution satisfies the planned mechanism; after-edit analysis is expressly excluded. | `787-no-after-edit-checks`; separate design. |
| Prompt/workflow header pointers | The design limits pointer changes to shared rules and template editor notes. | `787-no-prompt-workflow-header-pointers`; separate authoring policy. |
| Repo-only project rules | Consumer-shipped behavior meets this plan's goals. | `787-no-repo-only-rule-edits`; existing repository ownership. |

Live model receipt, same-pending-edit opportunity and measured visibility thresholds remain unverified technical claims under the accepted decisions, not silently deferred required tests. Adapter output and cold-start timing are verified locally. This plan authorizes no external probe or driver migration.

### Sensitive-file changes

**Sensitive-file changes:** Approved by the owner on 2026-12-18 at the plan review, relayed by the manager: "A) Accept the plan and approve the guard-file change." From the owner's 2026-12-18 decision in #1283 (item 11): `.bkit/core/.opencode/plugin/bkit-guardrails.js` (an agent guard) and its installed mirror `.opencode/plugin/bkit-guardrails.js`. The managed block gains the `gateguard-engine.js` part and a `GATEGUARD_PROCESS_PERSISTS` constant, and `bkitGuardrails` handles `v.tier === "edit"` by returning the advice once through `adviseOnceDelivery` (refuse-once hold, the identical retry runs), where it now returns null. No deny, ask, secret or refuse-once rule is loosened; the driver and its exports are unchanged. The mirror is written only by `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
No public CLI, dependency or durable schema changes. The internal `shellEditTargets` result changes from descriptions to structured evidence (`targets`, `unknown`, `readOnly`), and its callers change together. Existing entry points and consumer-owned drivers retain their interfaces. Advice preparation, batching and acknowledgement replace record-before-return behavior inside the shared engine. No new file is proposed.

## Where it fits

- Group 1: Bounded evidence and shared advice — done
  - TASK 1: Replace description-only shell detection with structured lexical evidence — done
  - TASK 2: Recognize bounded patch and script effects — done
  - TASK 3: Bound inspection and preserve enforcement composition — done
  - TASK 4: Prepare one shared general reminder and normalized identity — done
  - TASK 5: Select complete blocks before truthful acknowledgement — done
- Group 2: Managed host integration — done
  - TASK 6: Integrate Claude shell advice and NotebookEdit payloads — done
  - TASK 7: Integrate Cursor Delete and shell advice inside managed ownership — done
  - TASK 8: Integrate Codex initial shell commands and complete patch batches — done
  - TASK 9: Integrate Antigravity multi-replace and preserve OpenCode boundaries — done
- Group 3: Consumer pointers and integrated evidence — done
  - TASK 10: Ship accurate authoring pointers and coverage guidance — done
  - TASK 11: Prove fresh-install and upgrade footprints with preserved drivers — done
  - TASK 12: Prove rendered parity, bounds and fresh-consumer dogfood — done
  - TASK 13: Keep consumer-added list entries when a managed JSON file reconverges — done
- Group 4: Challenge round 1 findings — done
  - TASK 14: An agent writes a temp script with a heredoc and runs it in the same command (`cat > /tmp/w.py <<'PY' … PY` then `python3 /tmp/w.py`), and the script's `docs/testing.md` write gets no advice at all — done
  - TASK 15: `bash fix.sh`, `./fix.sh` or `bash <<'SH' … SH` runs `sed -i` on an agent-read file, and the shell check reports nothing, not even uncertainty — done
  - TASK 16: Wrapper options and `find -exec` hide an in-place edit: `xargs -I{} sed -i …`, `sudo -u me sed -i … docs/testing.md`, `timeout 5 sed -i …` and `find docs -name '*.md' -exec sed -i … {} +` all report nothing — done
  - TASK 17: `echo x &> docs/testing.md` and `echo x 1> docs/testing.md` overwrite the file, but the lexer files both under ignored fd redirects — done
  - TASK 18: bkit retires a list entry it once shipped (a broad `permissions.allow` rule, an `opencode.json` `plugin` path, a hook group for a removed hook file), and every upgraded consumer keeps it forever, because `mergeManagedJson` cannot tell a retired bkit entry from a consumer addition — accepted by owner — done
- Group 5: Challenge round 1 findings — done
  - TASK 19: An untrusted script or patch file the agent runs or applies plants forged `[bkit GateGuard]` instructions in the hook's trusted context — done
  - TASK 20: A patch file with a long whitespace `rename from` line stalls every shell hook call that names it for about 10 seconds (ReDoS) — done
- Group 6: Challenge round 2 findings — done
  - TASK 21: A consumer adds their own hook (`node scripts/my-check.js`) inside bkit's `PreToolUse` edit group, and this release's matcher change makes the upgrade merge silently delete it — done
  - TASK 22: On Cursor, a `Write` to `docs/a.md` records the file as warned through the unverified `additional_context` route, so a later `sed -i … docs/a.md` gets no per-file checklist even if the first reminder never reached the model — accepted by owner — done
  - TASK 23: An agent commits with the usual `git commit -m "$(cat <<'EOF' … don't … EOF)"` form and then runs `&& sed -i … docs/x.md` in the same command, and the shell check reports nothing at all — done
  - TASK 24: An agent copies or downloads a script and runs it in the same command (`cp template.py /tmp/run.py && python3 /tmp/run.py`, `curl -o /tmp/s.py URL && python3 /tmp/s.py`), and the script's `docs/x.md` write gets no advice and no uncertainty — done
  - TASK 25: An agent runs `npx tsx scripts/gen.ts`, `ruby fix.rb` or `perl fix.pl` that rewrites an agent-read file, and the shell check stays silent instead of warning that the script's targets cannot be determined — done
- Group 7: Group 6 verify findings — done
  - TASK 28: An agent makes a directory and copies a script into it in the same command (`mkdir -p /tmp/d && cp tpl.sh /tmp/d && bash /tmp/d/tpl.sh`), or copies a glob into a directory (`cp t*.py sub/ && python3 sub/tpl.py`), and the script's `docs/x.md` write gets no advice and no uncertainty — done
  - TASK 29: The four installed copies of the shell hook (`.claude/hooks/`, `.cursor/hooks/`, `.codex/hooks/`, `.agents/plugins/bkit/hooks/` `bkit-guardrails.cjs`) are one formatting change behind `.bkit/core/hooks/guardrails-shell.js`, so the mirror tests fail and the hooks suite is red — done
- Group 8: Challenge round 2 findings — done
  - TASK 26: On Cursor, `curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ docs/x.md` asks the user about the fetch, and the edit of `docs/x.md` gets no shell notice and no per-file checklist — done
  - TASK 27: A dense script source (a planted or minified 64 KiB `.js` / `.py` file the agent runs, or a 250 KiB inline `node -e` / heredoc script) stalls every shell hook call for seconds, because the script analyzers are quadratic and never check the 200 ms deadline — done
- Group 9: OpenCode shell-edit parity (run 2) — this group
  - TASK 30: Deliver shell-edit advice and the per-file checklist on OpenCode as a refuse-once hold — open
  - TASK 31: Match the docs to the OpenCode behaviour and refresh the installed mirrors — open

## The work

<!-- bkit:task 30 start -->

- [ ] **TASK 30:** Deliver shell-edit advice and the per-file checklist on OpenCode as a refuse-once hold
  - **READ:** `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js`: the existing hold-once delivery (`{ decision, delivered, retried, storeError }`) the `edit` tier reuses.
  - **READ:** `bkitGuardrails` in `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: the Antigravity `edit`-tier branch to match (`adviseOnceDelivery`, then `acknowledgeSelected(advice.selected)` only when delivered) and the refuse-once branch that acknowledges after a first-call hold.
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: in the managed block, add the `gateguard-engine.js` part after `guardrails-advice.js` and declare `GATEGUARD_PROCESS_PERSISTS = true`, as the OpenCode `bkit-gateguard.js` does. For `v.tier === "edit"`, return the composed advice text once through `adviseOnceDelivery("guardrails", sessionID, JSON.stringify([dir, c]), advice.text)` and acknowledge `advice.selected` only when `delivered`; an identical retry or an unusable retry store returns null and leaves the targets unacknowledged. In the `refuse-once` branch, call `acknowledgeSelected(advice.selected)` after a first-call hold. Keep the `deny` and `ask` results, the `read` and `webfetch` guards, the exports and the driver unchanged, and update the header comment to say edit advice is held once too. This is the sensitive-file change listed under Breaking Changes & Naming Review.
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: add the two OpenCode cases from the matrix beside `opencodeHooks`, on the real 1.x and 2.0 hooks with a fresh `TMPDIR` state folder and a scratch repository.
  - **UPDATE:** `SHELL_HOSTS` in `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`: add `"opencode"` to it, to `ShellHost`, to `GUARDS`, to `shellPayload` and to the `BUDGETS` table of the cold-start case (rendered `opencode-guardrails.mjs`, budget `{ limit: 8000, unit: "chars" }`). `runShellHost` runs OpenCode through a small child-process runner that imports the rendered plugin, registers the 2.0 hook and prints `{ decision: "allow" | "deny", reason }`, so the existing response parsing keeps working; the plugin's throw maps to `deny` with its reason and `blocked` stays false like Antigravity's deny-once. Replace the "OpenCode registers no shell hook" exception comment in `keeps rendered classification advice and acknowledgement equivalent` with the OpenCode edit-tool assertion it still needs.
  - **DEPENDS ON:** None.
  - **DONE WHEN:** On both OpenCode hooks a first `sed -i s/a/b/ docs/oc-edit.md` throws once with the shell-edit sentence, the per-file `First edit to` checklist and the retry line, the identical retry runs, and the edit tool is silent afterwards for that file. A fetch-plus-edit command's first hold shows its checklist and a later edit of that file does not repeat it. `python3 gen.py` and `cat` stay silent, an unresolved target keeps the "cannot be determined" notice, and a `tmp/` write gets nothing (#1173). The three shell-host cases of `gateguard-parity.integration.test.ts` pass with OpenCode in `SHELL_HOSTS`, and its cold-start case stays under the 1-second bound with the OpenCode response inside 8000 characters. Every existing OpenCode guardrails, deny, ask, secret and `webfetch` assertion passes unchanged. Suites that compare the installed `.opencode/plugin/bkit-guardrails.js` with its template (dogfood mirror drift) stay red until task 31 runs `upgrade`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `holds an OpenCode shell edit once with its authoring checklist` fails on both hooks returning without a throw for `sed -i s/a/b/ docs/oc-edit.md`, so no "edits files through the shell" reaches the model.
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `acknowledges the checklist an OpenCode fetch-plus-edit hold showed` fails on a later `sed -i` of the same file still carrying "First edit to" after the first hold showed it.
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `keeps rendered classification advice and acknowledgement equivalent` fails on the OpenCode exact-target call returning empty text instead of "edits files through the shell". This task changes what the test asserts, so it is named here.
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `shell advice › a shell edit from a subfolder acknowledges the file the edit tools name` fails on the OpenCode shell call lacking "First edit to `notes.md`". This task changes what the test asserts, so it is named here.
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts` fails on the OpenCode `src/notes.md` write lacking "edits files through the shell". This task changes what the test asserts, so it is named here.

<!-- bkit:task 30 end -->

<!-- bkit:task 31 start -->

- [ ] **TASK 31:** Match the docs to the OpenCode behaviour and refresh the installed mirrors
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the Shell-as-edit-channel row's Enforcement cell (line 319, "All hosts except OpenCode") becomes all five hosts, naming OpenCode and Antigravity as the refuse-once hold; the `gateguard-engine.js` part row (line 365) lists OpenCode `guardrails`; the OpenCode row of the edit-tool table (line 508) no longer says `bkit-guardrails.js` carries no edit advice, while still stating that the OpenCode edit tools get their advice after the edit.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the Guardrails row (line 469) drops "Shell edit (not on OpenCode)" so it matches the new behaviour.
  - **UPDATE:** `docs/testing.md`: the `guardrails-parity` row (line 950), the `gateguard-parity` row (line 936) and the "Guardrails OpenCode plugin" row (line 1082) name the OpenCode shell-edit hold.
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply and § Before You Save, before editing the `.bkit/core/.bkit/*.md` files.
  - **DEPENDS ON:** 30.
  - **DONE WHEN:** No doc line says OpenCode gets no shell-edit advice (`rg -n -i 'except opencode|not on opencode'` finds none in the files above). Final step: `pnpm tsx .bkit/core/engine/cli.ts upgrade` rewrites `.opencode/plugin/bkit-guardrails.js`, `.bkit/providers.md` and `.bkit/prompts.md` from the sources (mirrors are never edited by hand), and the mirror-drift, `parts` and `dogfood-templates` suites and `bkit check` pass.
  - **TEST FIRST:** n/a — docs and generated mirrors only; the behaviour is tested in task 30 and the mirror drift checks are cleared by running `upgrade`.

<!-- bkit:task 31 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Coverage and recovery guidance | `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/workflows.md`, `docs/testing.md` | Hook guidance search and phase documentation reads | Existing host/provider catalog and testing stack | EXTEND | Record limitations and diagnostics where operators find them; tasks 10–12. |

### Architecture entries

#### [MODIFY] `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, `.bkit/core/docs/templates/bkit-plan.md` and the 35 exact audit-template paths in task 10, `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/workflows.md`, `docs/testing.md`

Extend the existing authoring pointers and canonical guidance through the current install/render pipeline. Do not recreate retired `lite.md` or introduce a migration. Regenerate installed copies and affected `dist/` from source.

Reuse Inventory rows left out: 2; Architecture entries left out: 2 — read them in docs/plans/202611/787-show-authoring-rules-plan.md § Reuse Inventory and § Architecture & Component Changes.
