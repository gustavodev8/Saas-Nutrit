import "@testing-library/jest-dom/vitest";
import { describe, expect, it, vi, beforeEach, afterEach, beforeAll } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

// jsdom nao implementa ResizeObserver, exigido pelo Radix Checkbox.
beforeAll(() => {
  if (!("ResizeObserver" in globalThis)) {
    class ResizeObserverStub {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    (globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver = ResizeObserverStub;
  }
});

const fetchPublicBookingSettingsMock = vi.fn();
const fetchPublicServicesMock = vi.fn();
const fetchPublicAvailableSlotsMock = vi.fn();
const fetchPublicBookingPaymentStatusMock = vi.fn();

vi.mock("@/lib/workspaceBookings", async () => {
  const actual =
    await vi.importActual<typeof import("@/lib/workspaceBookings")>("@/lib/workspaceBookings");
  return {
    ...actual,
    fetchPublicBookingSettings: (...args: unknown[]) => fetchPublicBookingSettingsMock(...args),
    fetchPublicServices: (...args: unknown[]) => fetchPublicServicesMock(...args),
    fetchPublicAvailableSlots: (...args: unknown[]) => fetchPublicAvailableSlotsMock(...args),
    fetchPublicBookingPaymentStatus: (...args: unknown[]) =>
      fetchPublicBookingPaymentStatusMock(...args),
  };
});

import WorkspacePublicBookingPage, {
  BOOKING_POLL_INTERVAL_MS,
  BOOKING_POLL_MAX_ATTEMPTS,
} from "@/pages/WorkspacePublicBookingPage";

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

/** Avanca o fluxo: servico -> data/hora -> dados. */
async function goToInfoStep() {
  await screen.findByRole("heading", { name: /escolha o tipo de consulta/i });
  fireEvent.click(screen.getByRole("button", { name: /consulta inicial/i }));
  await screen.findByRole("heading", { name: /escolha a data e hor/i });

  fireEvent.click(screen.getByRole("button", { name: /primeira data dispon/i }));
  const slot = await screen.findByRole("button", { name: "10:00" });
  fireEvent.click(slot);

  fireEvent.click(await screen.findByRole("button", { name: /continuar/i }));
  await screen.findByRole("heading", { name: /seus dados/i });
}

describe("WorkspacePublicBookingPage — limite do polling de status", () => {
  beforeEach(() => {
    fetchPublicBookingSettingsMock.mockReset();
    fetchPublicServicesMock.mockReset();
    fetchPublicAvailableSlotsMock.mockReset();
    fetchPublicBookingPaymentStatusMock.mockReset();

    fetchPublicBookingSettingsMock.mockResolvedValue(SETTINGS);
    fetchPublicServicesMock.mockResolvedValue([SERVICE]);
    fetchPublicAvailableSlotsMock.mockResolvedValue([{ time: "10:00", available: true }]);
    // Pagamento nunca é aprovado — é o cenário de checkout abandonado.
    fetchPublicBookingPaymentStatusMock.mockResolvedValue("pending_payment");

    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({
        ok: true,
        json: async () => ({
          qr_code: "QR-CODE",
          qr_code_base64: "BASE64",
          booking_id: "booking-1",
          payment_id: "payment-1",
        }),
      })),
    );

    // Apenas setInterval/clearInterval viram falsos: o setTimeout real
    // permite que o waitFor do Testing Library continue funcionando.
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("para de consultar o status ao esgotar as tentativas e orienta o usuário", async () => {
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

    await screen.findByText("Pagamento via PIX");

    // Avança além do limite de tentativas (~2,5 minutos).
    await act(async () => {
      await vi.advanceTimersByTimeAsync(BOOKING_POLL_INTERVAL_MS * (BOOKING_POLL_MAX_ATTEMPTS + 2));
    });

    // O polling parou exatamente no limite.
    expect(fetchPublicBookingPaymentStatusMock).toHaveBeenCalledTimes(BOOKING_POLL_MAX_ATTEMPTS);

    // O usuário recebe a orientação neutra (o webhook ainda pode aprovar).
    expect(await screen.findByText(/Ainda não confirmamos o pagamento/i)).toBeInTheDocument();

    // Mais tempo não gera novas consultas.
    await act(async () => {
      await vi.advanceTimersByTimeAsync(BOOKING_POLL_INTERVAL_MS * 20);
    });
    expect(fetchPublicBookingPaymentStatusMock).toHaveBeenCalledTimes(BOOKING_POLL_MAX_ATTEMPTS);
  });

  it("mantém intacto o caminho feliz quando o pagamento é identificado", async () => {
    let statusChecks = 0;
    fetchPublicBookingPaymentStatusMock.mockImplementation(async () => {
      statusChecks += 1;
      return statusChecks >= 2 ? "paid" : "pending_payment";
    });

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

    await screen.findByText("Pagamento via PIX");

    await act(async () => {
      await vi.advanceTimersByTimeAsync(BOOKING_POLL_INTERVAL_MS * 3);
    });

    // Pagamento identificado leva à etapa de sucesso e o polling é encerrado.
    expect(await screen.findByText(/Agendamento confirmado/i)).toBeInTheDocument();
    expect(fetchPublicBookingPaymentStatusMock).toHaveBeenCalledTimes(2);
  });
});
