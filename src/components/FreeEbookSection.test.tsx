import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import FreeEbookSection from "./FreeEbookSection";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("FreeEbookSection", () => {
  it("requests the fixed public ebook and shows success only on HTTP success", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    render(<FreeEbookSection />);
    fireEvent.change(screen.getByPlaceholderText("Seu primeiro nome"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByPlaceholderText("seu@email.com"), { target: { value: "ana@example.com" } });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: /quero meu e-book gratuito/i }));
    await screen.findByText(/E-book a caminho!/);
    const payload = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(payload).toEqual({ to: "ana@example.com", client_name: "Ana", public_purpose: "free_ebook", register_lead: true, registration_consent: true, consent_version: "ebook-delivery-v1", operation_id: expect.any(String) });
    fireEvent.click(screen.getByRole("button", { name: "Solicitar novamente" }));
    fireEvent.click(screen.getByRole("button", { name: /quero meu e-book gratuito/i }));
    await screen.findByText(/E-book a caminho!/);
    expect(JSON.parse(fetchMock.mock.calls[1][1].body).operation_id).not.toBe(payload.operation_id);
  });

  it.each([429, 503])("does not report success for HTTP %s", async (status) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status, json: async () => ({}) }));
    render(<FreeEbookSection />);
    fireEvent.change(screen.getByPlaceholderText("seu@email.com"), { target: { value: "ana@example.com" } });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: /quero meu e-book gratuito/i }));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent(status === 429 ? "Muitas tentativas" : "Não foi possível confirmar o envio"));
    expect(screen.queryByText(/E-book a caminho!/)).not.toBeInTheDocument();
  });

  it("reports network failures", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    render(<FreeEbookSection />);
    fireEvent.change(screen.getByPlaceholderText("seu@email.com"), { target: { value: "ana@example.com" } });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: /quero meu e-book gratuito/i }));
    expect(await screen.findByText(/Não foi possível confirmar o envio/)).toBeInTheDocument();
  });

  it("requires consent and reports a partial registration failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, json: async () => ({ code: "registration_unavailable" }) }));
    render(<FreeEbookSection />);
    fireEvent.change(screen.getByPlaceholderText("seu@email.com"), { target: { value: "ana@example.com" } });
    const button = screen.getByRole("button", { name: /quero meu e-book gratuito/i });
    expect(button).toBeDisabled();
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(button);
    expect(await screen.findByRole("alert")).toHaveTextContent("Cadastro temporariamente indisponível");
  });
});
