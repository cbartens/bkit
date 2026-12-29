Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1153-may-answer-each-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose" | red | passed |
| 1 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "every ASK_POINTS entry and workflow wait maps to a classified row" | red | passed |
| 1 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 rules and prompts never delegate authority to the manager" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision" | red | passed |
| 10 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now" | red | passed |
| 11 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none" | red | passed |
| 12 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes" | red | passed |
| 13 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope" | red | passed |
| 14 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose" | taken-over | passed |
| 14 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "every ASK_POINTS entry and workflow wait maps to a classified row" | taken-over | passed |
| 15 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines" | red | passed |
| 16 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule" | red | passed |
| 17 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording" | red | passed |
| 18 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4" | red | passed |
| 19 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands" | red | passed |
| 20 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority" | red | passed |
| 21 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans" | red | passed |
| 22 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions" | red | passed |
| 23 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references" | red | passed |

## Gaps

None.

## Taken over

- Task 14 `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose", () => {
       const coreMd = readRepo(CORE_WORKFLOWS_DOC);
       const diagnostics = validateAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
       expect(diagnostics, JSON.stringify(diagnostics, null, 2)).toEqual([]);
   
       const { rows } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
       const byGroup = {
         "1": rows.filter((r) => r.group === "1"),
         "2": rows.filter((r) => r.group === "2"),
         "3": rows.filter((r) => r.group === "3"),
         "4": rows.filter((r) => r.group === "4"),
       };
   
       expect(byGroup["1"]).toHaveLength(8);
       expect(byGroup["2"]).toHaveLength(17);
       expect(byGroup["3"]).toHaveLength(1);
  -    expect(byGroup["4"].length).toBeGreaterThanOrEqual(20);
  +    expect(byGroup["4"]).toHaveLength(EXPECTED_GROUP4_COUNT);
   
       const byPoint = new Map(rows.map((r) => [r.point, r]));
       expect(byPoint.has("rule:ci-edits")).toBe(false);
       expect(byPoint.get("rule:sensitive-files")?.group).toBe("4");
       expect(byPoint.get("rule:commits")?.attribution).toBe("—");
   
       // Verify escaped pipe and literal em-dash preservation plus structured diagnostics on malformed rows.
       const synthetic = [
         `#### ${AUTHORITY_HEADING}`,
         "",
         "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
         "| --- | --- | --- | --- | --- | --- |",
         "| `rule:good` | `.agents/rules.md` | Uses `a \\| b` trigger | `1` | — | Clean prose. |",
         "| `rule:good` | `.agents/rules.md` | Duplicate key with #1153 and bkit:text:ceiling | `5` | `owner` | Leaky row. |",
       ].join("\n");
       const parsedSynthetic = parseAuthorityTable(synthetic, "synthetic.md");
       expect(parsedSynthetic.rows[0]?.trigger).toBe("Uses `a | b` trigger");
       expect(parsedSynthetic.rows[0]?.attribution).toBe("—");
   
       const syntheticDiags = validateAuthorityTable(synthetic, "synthetic.md");
       expect(syntheticDiags.map((d) => d.invariant)).toEqual(
         expect.arrayContaining([
           "duplicate Point key",
           'invalid Group "5" (expected 1, 2, 3, or 4)',
           "leaked tracker issue reference in Current Wording / Trigger",
           "leaked bkit-repo-only rule or script in Current Wording / Trigger",
         ]),
       );
       for (const diag of syntheticDiags) {
         expect(diag.file).toBe("synthetic.md");
         expect(diag.point).toBe("rule:good");
         expect(diag.recovery.length).toBeGreaterThan(10);
       }
     });
  ```

- Task 14 `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "every ASK_POINTS entry and workflow wait maps to a classified row" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("every ASK_POINTS entry and workflow wait maps to a classified row", () => {
       const ownerWaitSource = readRepo(".bkit/core/engine/audits/workflows/owner-wait-rows.test.ts");
       expect(ownerWaitSource).toContain(`const PRE_STATUS_WAIT = "${PRE_STATUS_WAIT}";`);
   
       const coreMd = readRepo(CORE_WORKFLOWS_DOC);
       const { rows, diagnostics } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
       expect(diagnostics, JSON.stringify(diagnostics, null, 2)).toEqual([]);
   
       const byPoint = new Map(rows.map((r) => [r.point, r]));
   
       for (const point of ASK_POINTS) {
         const key = `ask:${point}`;
         expect(byPoint.get(key)?.group, `missing or misclassified ${key}`).toBe("2");
       }
   
       // Required Group 2 non-ASK_POINTS workflow waits (including Q1=A and Q2=A).
       expect(byPoint.get("workflow:debug.foreign-path")?.group).toBe("2");
       expect(byPoint.get("workflow:debug.ci-run")?.group).toBe("2");
       expect(byPoint.get("workflow:startup.pre-status")?.group).toBe("2");
   
       // Required Group 4 workflow waits and stops.
       expect(byPoint.get("workflow:ship.confirm-assumed")?.group).toBe("4");
       expect(byPoint.get("workflow:build.test-exception")?.group).toBe("4");
       expect(byPoint.get("workflow:build.hard-blocker-accept")?.group).toBe("4");
       expect(byPoint.get("workflow:post-summary.open-questions")?.group).toBe("4");
       expect(byPoint.get("workflow:debug.sensitive-file")?.group).toBe("4");
   
       // Verify landed build sensitive-file, CHECK_HARM, UNSETTLED, and sensitive-file prompt clauses are classified Group 4.
  -    const group4Rows = rows.filter((r) => r.group === "4");
  -    const hasGroup4Row = (predicate: (r: AuthorityRow) => boolean) => group4Rows.some(predicate);
       expect(
         hasBuildSensitiveFileRow(rows),
         "bkit-build.md Sensitive files Decision Pause items must have a Group 4 row",
       ).toBe(true);
       expect(
  -      hasGroup4Row((r) => /CHECK_HARM/i.test(`${r.point} ${r.location} ${r.trigger}`)),
  +      byPoint.get("workflow:build.check-harm")?.group === "4",
         "bkit-build.md CHECK_HARM hard-blocker pause must have a Group 4 row",
       ).toBe(true);
       expect(
  -      hasGroup4Row((r) => /UNSETTLED/i.test(`${r.point} ${r.location} ${r.trigger}`)),
  +      byPoint.get("workflow:build.unsettled")?.group === "4",
         "bkit-build.md UNSETTLED hard-blocker pause must have a Group 4 row",
       ).toBe(true);
       expect(
         hasSensitiveFilePromptRow(rows),
         "sensitive-file prompt clauses must have Group 4 row(s)",
       ).toBe(true);
   
       // Scan live workflow files to ensure every wait/pause site corresponds to the mapped rows above.
       const workflowFiles = fs
         .readdirSync(path.join(REPO_ROOT, WORKFLOWS_DIR))
         .filter((f) => f.endsWith(".md"))
         .sort();
       const knownReasons = new Set([
         "decision",
         "grill",
         "draft",
         "loop",
         "foreign-path",
         "assumed",
         "merge",
       ]);
       const workflowContents = workflowFiles.map((file) => ({
         file,
         content: readRepo(path.posix.join(WORKFLOWS_DIR, file)),
       }));
       const observedReasons = new Set(
         workflowContents.flatMap(({ content }) =>
           [...content.matchAll(/--workflow=\w+ --type=owner-pause --field=reason=([\w-]+)/g)].map(
             (m) => m[1]!,
           ),
         ),
       );
       const preStatusWorkflows = workflowContents
         .filter(({ content }) => content.includes(PRE_STATUS_WAIT))
         .map(({ file }) => file);
   
       expect([...observedReasons].filter((r) => !knownReasons.has(r))).toEqual([]);
       expect(readRepo(`${WORKFLOWS_DIR}/bkit-design.md`)).toContain("reason=draft");
       expect(readRepo(`${WORKFLOWS_DIR}/bkit-debug.md`)).toContain("**Q1 — CI run:**");
       expect(readRepo(`${WORKFLOWS_DIR}/bkit-debug.md`)).toContain("**Q1 — Sensitive file:**");
       expect(readRepo(`${WORKFLOWS_DIR}/bkit-build.md`)).toContain("`PAUSE_QUESTION` = `UNPROVEN`");
       expect(readRepo(`${WORKFLOWS_DIR}/bkit-build.md`)).toContain("`PAUSE_QUESTION` = `CHECK_HARM`");
       expect(readRepo(`${WORKFLOWS_DIR}/bkit-build.md`)).toContain("`PAUSE_QUESTION` = `UNSETTLED`");
       expect(readRepo(`${WORKFLOWS_DIR}/bkit-design.md`)).toContain("answered by owner:");
       expect(readRepo(`${WORKFLOWS_DIR}/bkit-plan.md`)).toContain("answered by owner:");
       expect(preStatusWorkflows).toEqual([
         "bkit-build.md",
         "bkit-debug.md",
         "bkit-design.md",
         "bkit-plan.md",
         "bkit-ship.md",
       ]);
     });
  ```

