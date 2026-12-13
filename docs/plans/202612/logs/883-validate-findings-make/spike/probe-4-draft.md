<!-- draft:build-step11-validate -->
   - **If** `MERGE_ROUTE` = `validate` → for each finding in `needsValidation`, in order:
     1. Run one reproducing check: its test through `bkit:test:file`, else a read-only command or search.
     2. **If** the check could cause the harm the finding names (it writes data, publishes or runs the unsafe code) → `PAUSE_STEP` = 11, `PAUSE_QUESTION` = `CHECK` → **Decision Pause** before you run it.
     3. Record it:
        ```bash
        "{BKIT}" review check --file="{STATUS}" --step=build-challenge --id={ID} --result={confirmed|rejected|unsettled} --reason-file="{OUTBOX}/check-{ID}.md" --evidence-file="{OUTBOX}/check-{ID}.json"
        ```
     4. Then re-run sub-step 5.
<!-- draft:build-step11-round2 -->
3a. **If** `CHALLENGE_ROUND` > 1 → write the open findings and the round-2 scope, and pass both files in each reviewer's `Read:` in place of the whole-run diff:
   ```bash
   "{BKIT}" review open --file="{STATUS}" --step=build-challenge --artifact="tmp/bkit-open-{FID}.md"
   ```
   Add to each Context: `Cite **Prior:** {id} when you raise an open finding again.`
<!-- draft:build-owner-item -->
   - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one item per finding `review open` lists as still unsettled after round 2, titled `Task {N} {ID} [{Location}]`. State each check and its result, and what is still unknown. Options `Accept`, `Fix now` and `Stop`, with no recommendation.
1a. **If** `review open --step=build-challenge` lists an unsettled `HIGH` or `CRITICAL` finding → `PAUSE_STEP` = 15, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause** before the summary.
<!-- draft:plan-step5 -->
   **If** a `## CRITICAL` item of the reviews is `possible` → check it as `/bkit-build` Step 11 sub-step 6 does, with `--step=plan-review`, before `bkit-plan-update`. A rejected item is skipped with its reason; an unsettled one is applied and listed at Gate 1.
   **If** `REVIEW_ROUND` = 2 → add `tmp/bkit-open-{FID}.md` from `"{BKIT}" review open --file="{STATUS}" --step=plan-review --artifact="tmp/bkit-open-{FID}.md"` to each reviewer's `Read:`.
<!-- draft:design-review -->
   **If** a `## CRITICAL` item of the reviews is `possible` → check it as `/bkit-build` Step 11 sub-step 6 does, with `--step=design-review`, before `bkit-design-update`. A rejected item is skipped with its reason; an unsettled one is applied and listed under the design's `Risks & Open Questions`.
