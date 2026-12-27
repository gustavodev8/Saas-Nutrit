import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { toNutritHtml } from "../../vite.saasHtml";

vi.mock("vite", () => ({ loadEnv: () => ({}) }));

describe("index.html do SaaS", () => {
  it("não leva o título nem os dados do site legado", () => {
    const html = toNutritHtml(readFileSync("index.html", "utf-8"));
    expect(html).toContain("<title>Nutrit — Seu consultório organizado</title>");
    expect(html).not.toMatch(/Nutricionista Clínica|ld\+json|nutricionista\.com\.br/);
  });
});
