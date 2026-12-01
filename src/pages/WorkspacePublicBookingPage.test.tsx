import { describe, expect, it, vi, beforeEach, beforeAll } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

// jsdom nao implementa ResizeObserver, exigido pelo Radix Checkbox.
beforeAll(() => {
  if (!("ResizeObserver" in globalThis)) {
    class ResizeObserverStub {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    (globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver =
      ResizeObserverStub;
  }
});

const fetchPublicBookingSettingsMock = vi.fn();
const fetchPublicServicesMock = vi.fn();
const fetchPublicAvailableSlotsMock = vi.fn();

vi.mock("@/lib/workspaceBookings", async () => {
  const actual = await vi.importActual<typeof import("@/lib/workspaceBookings")>(
    "@/lib/workspaceBookings",
  );
  return {
    ...actual,
    fetchPublicBookingSettings: (...args: unknown[]) =>
      fetchPublicBookingSettingsMock(...args),
    fetchPublicServices: (...args: unknown[]) => fetchPublicServicesMock(...args),
    fetchPublicAvailableSlots: (...args: unknown[]) =>
      fetchPublicAvailableSlotsMock(...args),
  };
});

import WorkspacePublicBookingPage from "@/pages/WorkspacePublicBookingPage";

const SETTINGS = {
  slug: "clinica",
  presentation_name: "Dra. Ana",
  bio: "Nutricionista",
  min_notice_hours: 2,
  max_advance_days: 60,
  active_days: [1, 2, 3, 4, 5],
  blocked_dates: [],
};

const SERVICE = {
  id: "svc-1",
  name: "Consulta inicial",
  description: "Primeira consulta",
  duration_min: 60,
  price_cents: 15000,
  active: true,
  workspace_id: "w1",
};

function renderPage() {
  return render(
    <MemoryRouter initialEntries={["/w/clinica/agendar"]}>
      <Routes>
        <Route path="/w/:slug/agendar" element={<WorkspacePublicBookingPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

/** Avanca o fluxo: servico -> data/hora -> dados -> pagamento. */
async function goToInfoStep() {
  await screen.findByRole("heading", { name: /escolha o tipo de consulta/i });
  fireEvent.click(screen.getByRole("button", { name: /consulta inicial/i }));
  await screen.findByRole("heading", { name: /escolha a data e hor/i });

  // Escolhe a primeira data disponivel.
  fireEvent.click(
    screen.getByRole("button", { name: /primeira data dispon/i }),
  );
  const slot = await screen.findByRole("button", { name: "10:00" });
  fireEvent.click(slot);

  fireEvent.click(await screen.findByRole("button", { name: /continuar/i }));
  await screen.findByRole("heading", { name: /seus dados/i });
}

describe("WorkspacePublicBookingPage — anuncio de erro de pagamento", () => {
  beforeEach(() => {
    fetchPublicBookingSettingsMock.mockReset();
    fetchPublicServicesMock.mockReset();
    fetchPublicAvailableSlotsMock.mockReset();
    fetchPublicBookingSettingsMock.mockResolvedValue(SETTINGS);
    fetchPublicServicesMock.mockResolvedValue([SERVICE]);
    fetchPublicAvailableSlotsMock.mockResolvedValue([
      { time: "10:00", available: true },
    ]);
  });

  it("nao renderiza alerta antes de uma falha de pagamento", async () => {
    renderPage();
    await screen.findByRole("heading", { name: /escolha o tipo de consulta/i });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("anuncia a falha do pagamento em uma regiao role=alert", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue({
        ok: false,
        json: async () => ({ error: "Pagamento recusado pelo emissor." }),
      } as Response);

    renderPage();
    await goToInfoStep();

    fireEvent.change(screen.getByPlaceholderText("Seu nome"), {
      target: { value: "Joao Silva" },
    });
    fireEvent.change(screen.getByPlaceholderText("seu@email.com"), {
      target: { value: "joao@exemplo.com" },
    });
    fireEvent.click(screen.getByRole("checkbox"));

    fireEvent.click(screen.getByRole("button", { name: /pagar com pix/i }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Pagamento recusado pelo emissor.");
    expect(alert).toHaveAttribute("aria-live", "assertive");

    fetchSpy.mockRestore();
  });
});
