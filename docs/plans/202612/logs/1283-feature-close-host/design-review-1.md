Verdict: CONCERNS
Spike: false

<!-- verdict:end -->

# Design Review

Lens: Buildability — prior art, stack feasibility, library fit, integration risk.

## Prior Art Search

Repository searches covered the three utility agents, `.bkit/core/`, `.bkit/shared/`, the checker and its callers, sibling TOML readers, `docs/capabilities.md` and relevant decisions. The capability register has no row for these capabilities; text searches confirmed the implementations below. Serena was tried first, but project activation was unavailable and symbol extraction could not read the worktree; source searches and bounded reads supplied the evidence. No parallel review output was read.

<!-- prettier-ignore -->
| Capability | Existing solution, maturity and adoption | Fit and remaining gap | Recommendation |
| --- | --- | --- | --- |
| Five-host release assessment | Three maintained `utility-pre-release-check` agents in `.claude/agents/`, `.codex/agents/` and `.opencode/agents/`; existing diff, option-matrix, guardrail and report steps. | Existing review machinery covers more than 80% of the mechanism. The remainder is milestone input coverage, five explicit dispositions per capability and reconciliation. These are hand-authored producer files, not generated mirrors. | EXTEND-EXISTING. Preserve the three copies and existing HIGH / HOLD contract; no renderer or registry is needed. |
| Supported behavior and limitations | `.bkit/core/.bkit/{providers,cloud,jsonl}.md`, already used as the canonical catalogs. | More than 80% of the documentation mechanism exists. Remaining work is correcting or adding evidenced facts, including surface/version qualifiers. | EXTEND-EXISTING. Keep candidate findings in the audit report and stable limitations in their current homes. |
| Read-only Grok advisory | `detectUserHostSettings`, `alignmentFindings`, `idFor` and existing `PreflightFinding` output in `.bkit/core/engine/checks/after/host-permissions.ts`; invoked by the post-install checker at `checks/after/index.ts:421`. | The delivery mechanism is established. The new input format and its semantics are the gap. The Cursor override currently supplies JSON, so replacing its path with TOML would break existing callers. | EXTEND-EXISTING. Add the separate Grok input with isolated fixtures and retain the current JSON path. |
| TOML interpretation | `splitTomlStatements`, `parseTomlStringLiteral`, `parseTomlDottedKey`, `splitInlineTableEntries` and `parseCodexMcpTables` in `checks/tips/detect.ts:198` onward; used by Codex MCP detection. `codexValue` in the permission checker is only a top-level double-quoted string matcher. | The sibling scanner handles substantial syntax but is private and tailored to MCP extraction. It skips unrecognized statements and is not a document-validity API. Its coverage cannot honestly be called greater than 80% of the draft's malformed-document contract. | ADAPT the existing lexical helpers if their validated scope fits; explicitly decide their validity contract before extracting them. Do not duplicate the scanner or assume the existing MCP extractor is a full parser. |
| Regression fixtures | `host-permissions.test.ts`, `host-permissions.jsonc.test.ts`, `checks/after/index.test.ts` and existing install/hook suites. Established Vitest tests already use disposable directories and user-file overrides. | More than 80% of the fixture mechanism exists. Remaining cases concern Grok syntax, key precedence, uncertainty and unchanged files. Fixture isolation must cover every caller that enumerates user overrides. | EXTEND-EXISTING. Reuse the existing tests and feature owners rather than creating another parity suite. |

External searches included `Node.js TOML parser built-in`, `Node.js TOML configuration parsing best practice 2026`, `Vitest filesystem configuration fixtures built-in`, `Vitest temporary files configuration tests best practice 2026`, `Node.js release audit cross platform built-in`, `cross platform feature parity release review best practice 2026` and `Grok Build hooks built-in cursor_hook_entries`.

The [Node 24 API index](https://nodejs.org/docs/latest-v24.x/api/index.html) supplies filesystem facilities but no TOML parser or release-parity assessor. Ecosystem TOML parsers exist, including [toml](https://www.npmjs.com/package/toml?activeTab=versions), but no dependency is selected here. [Vitest's filesystem guidance](https://vitest.dev/guide/mocking/file-system) says it has no built-in filesystem mock and recommends `memfs` when mocking is needed; the repository's existing real temporary-file fixtures already meet this task's requirement. The [TOML specification](https://toml.io/en/v1.0.0) makes quoted/dotted keys, string forms and duplicate-key rejection relevant. [Grok's official hook documentation](https://docs.grok.com/build/agents-window/hooks) confirms that the Agents Window and Terminal UI have distinct event/configuration contracts. None of these sources justifies replacing established repository mechanisms. Decision order step 3 decides reuse; step 2 preserves the existing ownership and release policy.

## Stack Feasibility

Buildable within the approved single-package Node.js / TypeScript / Vitest stack once the addressable caveats below are resolved. `package.json:44` requires Node >=24; the installed toolchain matches TypeScript 7.0.2 and Vitest 5.1.0. No server, database, new command, persistent schema or migration is required.

The review extension is Markdown/TOML instruction maintenance. The checker extension can use the current synchronous read and advisory interfaces. Its constraints are a distinct Grok input, a defined TOML validity/result contract, key precedence supported by evidence, and no writes to user configuration. Exact sensitive-file approval remains an implementation prerequisite, as the supplied input explicitly states. The utility authoring question is already answered by repository authority.

## Library / API Evaluation

<!-- prettier-ignore -->
| Library / API | Maturity, types and license | Footprint and fit |
| --- | --- | --- |
| Node filesystem / path / OS APIs | Established APIs already imported by the checker. `@types/node` 24.19.2 supplies declarations and is MIT-licensed. The [Node filesystem documentation](https://nodejs.org/docs/latest-v24.x/api/fs.html) confirms the existing string-path and UTF-8 read contract. | Already required runtime; no incremental package or native binary. Read failures must be represented deliberately. |
| TypeScript 7.0.2 | Installed repository toolchain; `node_modules/typescript/package.json` declares Apache-2.0. Existing `Host`, `UserFile` and `PreflightFinding` types cover integration. | No added compiler or runtime dependency. Keep new parse results typed instead of conflating absent, invalid and non-ask input. |
| Vitest 5.1.0 | Installed test framework, MIT license and bundled declarations verified in its package manifest. | Development-only; extend existing isolated filesystem tests. No need for `memfs` or another test runner. |
| Existing TOML helpers | Repository-maintained TypeScript under the repository's MIT license. Existing MCP-specific adoption, not a general TOML library. | No package addition if adapted, but extracting them affects Codex detector callers. Full-document validation is not currently provided. |
| Host configuration and hook contracts | Operator-supplied external runtimes, not linked SDKs. Current official Grok docs verify the `[ui]` names and precedence. | No bundled host runtime. Documentation is evidence for its stated surface, not a live result for Grok 2.0.25 or Cursor IDE 3.35.11. |

No new library is approved or needed merely to deliver the audit mechanism. If the parser decision introduces a runtime dependency, evaluate its exact version, license, TypeScript API, published size and invalid-input behavior before claiming the draft's dependency-free footprint. The existing package has only `cross-spawn` in `dependencies`; a parser would be a material distribution change, not an already installed runtime facility.

## Integration Risk

The blast radius is the three internal release reviewers, their current report contract, the shared post-install checker, its unit/integration callers and any TOML helpers extracted from the Codex detector. This is one npm package, not a monorepo. No consumer application integration or network service changes are required.

The draft correctly keeps linked features with their existing owners. `1041-host-neutral-install-plan.md:215` retains item 8 under #1041; `1143-guard-refuse-instead-plan.md:140` explicitly removes the obsolete Cursor advisory. A tracker state alone cannot substitute for candidate evidence. The existing release reviewer assigns HOLD only for CRITICAL findings, so adding HIGH parity findings does not require a verdict change.

All proposed components serve a Success Criteria row or provide verification. There is no necessity caveat. The test-isolation and parser boundaries below are the main code integration concerns. The catalog identifies the utility files as hand-authored, so mirror regeneration applies to changed shipped catalogs, not those three utility files.

## PoC Approach

After the separately required implementation approval, use one disposable fixture directory and the existing checker test harness. Exercise current and legacy keys alone, both keys together, equivalent quoted/dotted/table forms, unrelated tables, invalid documents and unreadable inputs. Assert the advisory ID/severity, distinguish uncertainty from a configured mode, and compare fixture bytes before and after. Keep the old Cursor JSON tests running with the same override.

For release review, use a tiny candidate diff plus milestone fixture containing one duplicated capability, one omitted host, one documented limitation and one unavailable evidence source. Each of the three reviewers must preserve both origins, account for all five hosts and retain the existing severity/verdict mapping. Treat historical Grok hook observations as supplied evidence. Do not use this proof to claim a fresh host runtime test.

This is an approach only; no probe, test, build or install was run in this review.

## Unknowns & Blockers

- Exact owner approval for the new read-only Grok path in `host-permissions.ts` remains outstanding. This is an authorization prerequisite, not an experiment.
- The design must choose the TOML reader and validity/result contract. Source inspection already proves the existing MCP extractor is insufficient as a complete validator; choosing the intended contract does not require a runtime spike.
- The target-version policy must say whether current official semantics are the contract or an older binary must be supported specifically. The provided field observations can remain dated evidence. Fresh older-runtime claims require version-matched source or an authorized isolated observation and are not established by this review.

No unresolved architectural claim presently requires running code as its only means of resolution. Ordinary implementation and release tests remain necessary; they do not by themselves require a design spike.

## Verdict Reasoning

CONCERNS: the chosen boundaries and approved stack are suitable, but the design introduces a redundant authoring stop and leaves its Grok input/result contract insufficiently concrete. These are addressable design corrections; none requires replacing the architecture or absorbing linked features.

Decision order step 3 resolves the utility ownership and current key precedence from repository and official sources. Step 1 requires accurate advisory claims and retains the explicitly reserved sensitive-file approval. Step 2 preserves the three-reviewer footprint, HIGH parity severity and linked feature ownership. No project goal lowers a finding or changes the verdict.

## CRITICAL

- **Remove the redundant utility authoring approval.** The draft treats the three internal release agents as prohibited mirrors and offers a new renderer as the alternative, but the catalog explicitly identifies them as hand-authored producer files; use that existing authoring path and remove this stop from Risks & Open Questions while keeping sensitive-checker approval separate.
  **Location:** `docs/plans/202612/logs/1283-feature-close-host/design-v1-draft.md:142`
  **Confidence:** proven
  **Evidence:** `.bkit/core/.bkit/prompts.md:137` states that the utilities live only in the three host directories, are hand-authored, have no core prompt source and are not shipped. `docs/decisions.jsonl:925` and `:977` corroborate this ownership. Decision order step 3 resolves the file classification, with step 2's recorded owner selection of the three files; it does not waive a rule for actual generated mirrors.

- **Specify a file-setting advisory and resolve documented key precedence.** The draft promises an effective Grok mode from one fixed user file and leaves competing keys unresolved, although current official docs establish `permission_mode` precedence and describe other configuration locations; state exactly what the inspected file proves, adopt the documented precedence for the supported target, and avoid claiming the live session's effective mode from that file alone.
  **Location:** `docs/plans/202612/logs/1283-feature-close-host/design-v1-draft.md:98`
  **Confidence:** proven
  **Evidence:** [Grok Permissions](https://docs.grok.com/build/features/permissions) explicitly gives the current key precedence. [Settings reference](https://docs.grok.com/build/settings/reference) documents `GROK_HOME` and `$GROK_HOME/config.toml`; the permission page also names managed/requirements settings. The issue scope requests the user-file advisory, not a new effective-runtime policy resolver. Decision order step 3 settles current semantics, and step 1 keeps the implementation within that scope. The current documentation does not prove historical 2.0.25 behavior.

- **Name the TOML validity and uncertainty interface before implementation.** The draft relies on an unspecified compatible reader and existing diagnostic conventions, but the available parser extracts MCP fields permissively and the current checker silently skips read/parse failures; select the parsing approach and define how invalid/unreadable input reaches the caller without an ask-mode finding or an implicit clean result.
  **Location:** `docs/plans/202612/logs/1283-feature-close-host/design-v1-draft.md:98`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/checks/tips/detect.ts:198` drops unfinished statement buffers and `:454` begins a permissive MCP-specific extraction; `.bkit/core/engine/checks/after/host-permissions.ts:83` collapses failed reads to null, `:289` returns no findings for invalid JSON, and `:322` skips null text. These are not the explicit uncertainty interface described by the draft. The [TOML specification](https://toml.io/en/v1.0.0) rejects duplicate keys and defines multiple equivalent key/string forms. Decision order steps 1 and 3 require a correct, implementable contract.

## OPTIONAL

- **Name every fixture-isolation caller in the verification scope.** A new Grok user-path override should be disabled or pointed into scratch storage wherever the existing suite enumerates overrides, so checker tests cannot start reading the developer's real Grok configuration.
  **Location:** `docs/plans/202612/logs/1283-feature-close-host/design-v1-draft.md:100`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/checks/after/host-permissions.test.ts:11`, `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts:9` and `.bkit/core/engine/checks/after/index.test.ts:1138` maintain separate environment-key lists. The draft already asks to inspect override callers; naming these makes that obligation concrete. Decision order step 3.

## OUT OF SCOPE

Implementation of linked parity fixes, tracker-install ownership changes, actual home settings, new credentials, fresh live host probes, and changes to release severity or hold policy. No additional findings outside the buildability lens are asserted.
