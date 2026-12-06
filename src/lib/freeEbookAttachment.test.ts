import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FREE_EBOOK_FILENAME, isFreeEbookRequest, makeFreeEbookAttachment } from "../../supabase/functions/send-free-ebook/freeEbook";
import { loadFreeEbook } from "../../supabase/functions/send-free-ebook/ebookSource";

describe("free ebook attachment", () => {
  it("encodes the supplied PDF without changing its bytes", () => {
    const bytes = readFileSync("supabase/functions/send-free-ebook/ebook-natal.pdf");
    const attachment = makeFreeEbookAttachment(bytes);
    expect(attachment.filename).toBe(FREE_EBOOK_FILENAME);
    expect(Buffer.from(attachment.content, "base64").equals(bytes)).toBe(true);
  });

  it("embeds exactly the original PDF without packaging a second static copy", async () => {
    const config = readFileSync("supabase/config.toml", "utf8");
    const handler = readFileSync("supabase/functions/send-free-ebook/index.ts", "utf8");
    const functionSection = config.match(/\[functions\.send-free-ebook\]([^[]*)/)?.[1];
    expect(functionSection).toBeDefined();
    expect(functionSection).toMatch(/^\s*verify_jwt\s*=\s*false\s*$/m);
    expect(config).not.toMatch(/^\s*\[functions\.send-material\]/m);
    expect(functionSection).not.toMatch(/^\s*static_files\s*=/m);
    expect(handler).toContain("await loadFreeEbook()");
    expect(Buffer.from(await loadFreeEbook()).equals(readFileSync("supabase/functions/send-free-ebook/ebook-natal.pdf"))).toBe(true);
  });

  it("rejects invalid or oversized content", () => {
    expect(() => makeFreeEbookAttachment(new TextEncoder().encode("not a pdf"))).toThrow();
    expect(() => makeFreeEbookAttachment(new Uint8Array(10 * 1024 * 1024 + 1))).toThrow();
  });

  it("supports the explicit purpose and the legacy subject", () => {
    expect(isFreeEbookRequest("free_ebook")).toBe(true);
    expect(isFreeEbookRequest(undefined, "Seu e-book gratuito chegou!")).toBe(true);
    expect(isFreeEbookRequest("free_booking_confirmation")).toBe(false);
  });
});
