import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import LeadCapturePopup from "./LeadCapturePopup";

beforeEach(() => { localStorage.clear(); vi.useFakeTimers(); });
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("LeadCapturePopup ebook registration", () => {
  it("requires consent and sends the ebook registration request", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    render(<LeadCapturePopup />);
    act(() => { vi.advanceTimersByTime(300); });
    fireEvent.change(screen.getByPlaceholderText("Seu primeiro nome"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByPlaceholderText("Seu melhor e-mail"), { target: { value: "ana@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("WhatsApp com DDD"), { target: { value: "75999998888" } });
    const button = screen.getByRole("button", { name: /sim, quero receber grátis/i });
    expect(button).toBeDisabled();
    fireEvent.click(screen.getByRole("checkbox"));
    await act(async () => { fireEvent.click(button); });
    expect(screen.getByText("E-book enviado! 🎉")).toBeInTheDocument();
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({ public_purpose: "free_ebook", register_lead: true, registration_consent: true, phone: "75999998888" });
  });

  it("does not dismiss or report success when registration fails after sending", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, json: async () => ({ code: "registration_unavailable" }) }));
    render(<LeadCapturePopup />);
    act(() => { vi.advanceTimersByTime(300); });
    fireEvent.change(screen.getByPlaceholderText("Seu primeiro nome"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByPlaceholderText("Seu melhor e-mail"), { target: { value: "ana@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("WhatsApp com DDD"), { target: { value: "75999998888" } });
    fireEvent.click(screen.getByRole("checkbox"));
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: /sim, quero receber grátis/i })); });
    expect(screen.getByRole("alert")).toHaveTextContent("Cadastro temporariamente indisponível");
    expect(localStorage.getItem("nutrivida_lead_popup")).toBeNull();
  });
});
