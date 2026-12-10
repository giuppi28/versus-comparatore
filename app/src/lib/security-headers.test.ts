import { describe, expect, it } from "vitest";
import { SECURITY_HEADERS } from "./security-headers";

describe("SECURITY_HEADERS", () => {
  it("has exactly the four agreed headers with their values", () => {
    expect(Object.fromEntries(SECURITY_HEADERS.map((h) => [h.key, h.value]))).toEqual({
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "X-Frame-Options": "SAMEORIGIN",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    });
  });

  it("sends no CSP and no HSTS (CSP needs nonce work; Vercel sends HSTS)", () => {
    const keys = SECURITY_HEADERS.map((h) => h.key.toLowerCase());
    expect(keys).not.toContain("content-security-policy");
    expect(keys).not.toContain("strict-transport-security");
  });
});
