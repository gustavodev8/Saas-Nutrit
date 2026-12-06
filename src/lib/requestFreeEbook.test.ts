import { afterEach, describe, expect, it, vi } from "vitest";
import { requestFreeEbook } from "./requestFreeEbook";

afterEach(() => { sessionStorage.clear(); vi.unstubAllGlobals(); });

describe("ebook operation identity", () => {
  it("reuses the same operation after an ambiguous network failure", async () => {
    sessionStorage.clear();
    const fetchMock = vi.fn().mockRejectedValueOnce(new Error("network"));
    fetchMock.mockResolvedValueOnce({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    await expect(requestFreeEbook("Ana", "ana@example.com")).rejects.toThrow();
    await requestFreeEbook("Ana", "ana@example.com");
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/functions\/v1\/send-free-ebook$/);
    const first = JSON.parse(fetchMock.mock.calls[0][1].body);
    const second = JSON.parse(fetchMock.mock.calls[1][1].body);
    expect(second.operation_id).toBe(first.operation_id);
    expect(first.consent_version).toBe("ebook-delivery-v1");
  });

  it("uses a new operation after a confirmed rejection", async () => {
    sessionStorage.clear();
    const fetchMock = vi.fn().mockResolvedValueOnce({ ok: false, json: async () => ({ code: "delivery_rejected" }) }).mockResolvedValueOnce({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    await expect(requestFreeEbook("Ana", "ana@example.com")).rejects.toThrow("delivery_rejected");
    await requestFreeEbook("Ana", "ana@example.com");
    expect(JSON.parse(fetchMock.mock.calls[1][1].body).operation_id).not.toBe(JSON.parse(fetchMock.mock.calls[0][1].body).operation_id);
  });
});
