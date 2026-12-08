// guard.test.ts — the `bkit guard` command spec. The behaviour over a real git repository is
// covered by guard.integration.test.ts.

import { describe, expect, it } from "vitest";

import { COMMANDS } from "../registry";

describe("guard command spec", () => {
  const spec = COMMANDS.find((c) => c.noun === "guard");

  it("is registered with a retries verb", () => {
    expect(spec).toBeDefined();
    expect(Object.keys(spec!.verbs)).toEqual(["retries"]);
  });

  it("takes a --since flag", () => {
    expect(JSON.stringify(spec!.verbs.retries.flags)).toContain('"since"');
  });
});
