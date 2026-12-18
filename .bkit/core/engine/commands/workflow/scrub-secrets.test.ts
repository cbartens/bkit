import * as os from "node:os";

import { afterEach, describe, expect, it, vi } from "vitest";

import { scrubSecrets } from "./scrub-secrets";

afterEach(() => vi.unstubAllEnvs());

describe("scrubSecrets", () => {
  it("replaces the value of a credential-named environment variable with its name", () => {
    vi.stubEnv("MY_SERVICE_TOKEN", "supersecretvalue123");
    expect(scrubSecrets("call failed with supersecretvalue123 here", process.cwd())).toBe(
      "call failed with <MY_SERVICE_TOKEN> here",
    );
  });

  it("redacts the password in a URL", () => {
    expect(scrubSecrets("clone https://user:hunter2pw@example.com/x.git", process.cwd())).toBe(
      "clone https://user:<redacted>@example.com/x.git",
    );
  });

  it("redacts token-shaped values and bearer headers", () => {
    const out = scrubSecrets(
      "ghp_abcdefghij1234567890 and Authorization: Bearer abc.def.ghi",
      process.cwd(),
    );
    expect(out).toBe("<redacted> and Authorization: Bearer <redacted>");
  });

  it("redacts a whole private key block", () => {
    const key = "-----BEGIN PRIVATE KEY-----\nAAAA\nBBBB\n-----END PRIVATE KEY-----";
    expect(scrubSecrets(`k ${key} e`, process.cwd())).toBe("k <redacted> e");
  });

  it("shortens the home directory to ~", () => {
    const home = os.homedir();
    expect(scrubSecrets(`${home}/somewhere/else`, process.cwd())).toContain("~/somewhere");
  });
});
