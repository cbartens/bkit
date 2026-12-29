Step 10 Summary: `bkit workflows summary` printed verdict FAIL (failures 1).

Reasons it printed:
- design-spike FAIL
- design-apply-review CONCERNS
- design-organise CONCERNS
- 2 grill answer(s) assumed without the owner
- 8 deferral(s) from this run remain open

The spike FAIL is two disproven claims in the v1 lane decision table (a ship's failed probe answered cancel=false; `gh run list` with no `--limit` returns 20 rows). design-v2-reviewed.md applies both fixes (ship decided first with no probe; `--limit 100`, a full page answers cancel=false). The organised design is `design-v3-organised.md`; it was not promoted to the canonical bucket because the run stops here.
