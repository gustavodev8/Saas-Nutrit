import { describe, expect, it } from "vitest";
import { rateLimits, readBoundedJson, trustedClientIp, validPayload } from "../../supabase/functions/send-free-ebook/publicSafety";

describe("send-material public safety", () => {
  it("requires the explicitly trusted ingress and canonicalizes IPs", () => {
    const req = new Request("https://example.test", { headers: { "cf-connecting-ip": "2001:0db8::1", "x-forwarded-for": "8.8.8.8" } });
    expect(trustedClientIp(req, undefined)).toBeNull();
    expect(trustedClientIp(req, "cloudflare")).toBe("2001:db8::1");
    expect(trustedClientIp(new Request("https://example.test", { headers: { "cf-connecting-ip": "1.2.3.4, 8.8.8.8" } }), "cloudflare")).toBeNull();
  });

  it("uses separate global, IP and normalized recipient buckets", () => {
    expect(rateLimits("1.2.3.4").map((entry) => entry.identityKey)).toEqual(["global", "1.2.3.4"]);
    expect(rateLimits("1.2.3.4", " Ana@Example.COM ")[0].identityKey).toBe("ana@example.com");
    expect(rateLimits("different", "ana@example.com")).toEqual(rateLimits("1.2.3.4", " ANA@example.com "));
  });

  it("bounds actual body bytes as well as declared length", async () => {
    await expect(readBoundedJson(new Request("https://example.test", { method: "POST", body: '{"to":"a@b.c"}' }), 4)).rejects.toThrow("too_large");
    await expect(readBoundedJson(new Request("https://example.test", { method: "POST", headers: { "content-length": "999" }, body: "{}" }), 10)).rejects.toThrow("too_large");
    await expect(readBoundedJson(new Request("https://example.test", { method: "POST", body: "{" }), 20)).rejects.toThrow("invalid_json");
  });

  it("preserves booking and admin payloads while rejecting invalid public attachments", () => {
    expect(validPayload({ to: "a@b.co", subject: "Sua consulta gratuita foi confirmada!", body: "ok" }, false)).toBe(true);
    expect(validPayload({ to: "a@b.co", subject: "Material", body: "ok", attachments: [{ filename: "a.pdf", content: "YQ==" }] }, true)).toBe(true);
    expect(validPayload({ to: "a@b.co", attachments: [{ filename: "a.pdf", content: "YQ==" }] }, false)).toBe(false);
    expect(validPayload({ to: 123 }, false)).toBe(false);
    expect(validPayload({ to: "a@b.co", client_name: "x".repeat(201) }, false)).toBe(false);
    expect(validPayload({ to: "a@b.co", public_purpose: "free_ebook", register_lead: true }, false)).toBe(false);
    expect(validPayload({ to: "a@b.co", public_purpose: "free_ebook", register_lead: true, registration_consent: true, consent_version: "ebook-delivery-v1", operation_id: "11111111-1111-4111-8111-111111111111" }, false)).toBe(false);
    expect(validPayload({ to: "a@b.co", public_purpose: "free_ebook", register_lead: true, registration_consent: true, consent_version: "ebook-delivery-v1", operation_id: "11111111-1111-4111-8111-111111111111", phone: "75999990000" }, false)).toBe(true);
  });

});
