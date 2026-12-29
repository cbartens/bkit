The engine inferred `ci-failed` in the failure row. This classification is incorrect. The run stopped for a routing error before testing.

The manager stopped the debug run before Step 3 because the fix is known, no failing suite or CI run was identified, and the request omitted `[repro]`. No suite ran. The manager routed the config correction to a small-fix helper under `.bkit/workflows.md` § When to Run.

An offline `sync --dry-run` with a populated source and a simulated GitHub secret would write `ANTHROPIC_API_KEY` and delete `BKIT_ANTHROPIC_API_KEY`. With an empty source and the other key populated, it would still delete the prefixed secret. Neither dry run attempted a write.
