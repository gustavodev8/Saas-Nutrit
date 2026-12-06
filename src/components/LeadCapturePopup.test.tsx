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
    act(() => { vi.advanceTimersByTime(3000); });
    fireEvent.change(screen.getByPlaceholderText("Seu nome completo"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByPlaceholderText("Seu melhor e-mail"), { target: { value: "ana@example.com" } });
    const button = screen.getByRole("button", { name: /quero receber o e-book/i });
    expect(button).toBeDisabled();
    fireEvent.click(screen.getByRole("checkbox"));
    await act(async () => { fireEvent.click(button); });
    expect(screen.getByText("Cadastrado com sucesso!")).toBeInTheDocument();
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({ public_purpose: "free_ebook", register_lead: true, registration_consent: true });
  });

  it("does not dismiss or report success when registration fails after sending", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, json: async () => ({ code: "registration_unavailable" }) }));
    render(<LeadCapturePopup />);
    act(() => { vi.advanceTimersByTime(3000); });
    fireEvent.change(screen.getByPlaceholderText("Seu nome completo"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByPlaceholderText("Seu melhor e-mail"), { target: { value: "ana@example.com" } });
    fireEvent.click(screen.getByRole("checkbox"));
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: /quero receber o e-book/i })); });
    expect(screen.getByRole("alert")).toHaveTextContent("Cadastro temporariamente indisponível");
    expect(localStorage.getItem("nutrivida_lead_popup")).toBeNull();
  });
});
