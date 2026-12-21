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

  it("keeps the values of the D-Bus and macOS security session variables", () => {
    vi.stubEnv("DBUS_SESSION_BUS_ADDRESS", "unix:path=/run/user/1000/bus");
    vi.stubEnv("SECURITYSESSIONID", "186a7");
    vi.stubEnv("APP_SESSION_SECRET", "sessionsecret42");
    expect(
      scrubSecrets("bus unix:path=/run/user/1000/bus id 186a7 key sessionsecret42", process.cwd()),
    ).toBe("bus unix:path=/run/user/1000/bus id 186a7 key <APP_SESSION_SECRET>");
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
