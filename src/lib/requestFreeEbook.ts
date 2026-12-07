export async function requestFreeEbook(name: string, email: string, phone?: string): Promise<void> {
  const storageKey = "personal-ebook-operation-v1";
  let operationId = sessionStorage.getItem(storageKey);
  if (!operationId) {
    operationId = crypto.randomUUID();
    sessionStorage.setItem(storageKey, operationId);
  }
  const normalizedPhone = phone?.replace(/\D/g, "").trim() || undefined;
  const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-free-ebook`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: import.meta.env.VITE_SUPABASE_ANON_KEY },
    body: JSON.stringify({ to: email.trim(), client_name: name.trim(), public_purpose: "free_ebook", register_lead: true, registration_consent: true, consent_version: "ebook-delivery-v1", operation_id: operationId, ...(normalizedPhone ? { phone: normalizedPhone } : {}) }),
  });
  if (!response.ok) {
    if (response.status === 429) throw new Error("rate_limited");
    const data: unknown = await response.json().catch(() => null);
    if (data && typeof data === "object" && "code" in data && data.code === "registration_unavailable") {
      throw new Error("registration_unavailable");
    }
    if (data && typeof data === "object" && "code" in data && data.code === "delivery_rejected") {
      sessionStorage.removeItem(storageKey);
      throw new Error("delivery_rejected");
    }
    if (data && typeof data === "object" && "code" in data && data.code === "delivery_pending") throw new Error("delivery_pending");
    throw new Error("send_failed");
  }
  sessionStorage.removeItem(storageKey);
}
