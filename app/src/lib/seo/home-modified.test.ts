import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/data", () => ({
  getRepository: vi.fn(),
}));

import { getRepository } from "@/lib/data";
import { HOME_CONTENT_UPDATED } from "./dates";
import { loadHomeModifiedDay } from "./home-modified";
import { buildLlmsTxt } from "./llms";

afterEach(() => vi.restoreAllMocks());

describe("loadHomeModifiedDay", () => {
  it("falls back to HOME_CONTENT_UPDATED and never throws when the offers read fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(getRepository).mockImplementation(() => {
      throw new Error("db down");
    });
    await expect(loadHomeModifiedDay()).resolves.toBe(HOME_CONTENT_UPDATED);
  });

  it("returns the latest offer day when it is later than the home content date", async () => {
    vi.mocked(getRepository).mockReturnValue({
      listActiveOffers: async () => [{ updated_at: "2027-01-15T09:00:00Z" }],
    } as never);
    await expect(loadHomeModifiedDay()).resolves.toBe("2027-01-15");
  });

  it("feeds the same day to llms.txt", () => {
    expect(buildLlmsTxt("https://x.it", null, "2027-01-15")).toContain("Ultimo aggiornamento: 2027-01-15");
  });
});
