export const FREE_EBOOK_FILENAME = "Natal_e_Festas_Low_Carb_Fillipe_David.pdf";
const MAX_PDF_BYTES = 10 * 1024 * 1024;

export async function ebookIdentityHash(secret: string, purpose: string, value: string): Promise<string> {
  if (!secret.trim()) throw new Error("Ebook HMAC secret required");
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${purpose}|${value}`));
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function isFreeEbookRequest(purpose?: string, subject = ""): boolean {
  const normalized = subject.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  return purpose === "free_ebook" || normalized.includes("e-book gratuito") || normalized.includes("ebook gratuito");
}

export function makeFreeEbookAttachment(bytes: Uint8Array): { filename: string; content: string } {
  if (bytes.length < 5 || bytes.length > MAX_PDF_BYTES ||
      String.fromCharCode(...bytes.subarray(0, 5)) !== "%PDF-") {
    throw new Error("Invalid free ebook PDF");
  }
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return { filename: FREE_EBOOK_FILENAME, content: btoa(binary) };
}
