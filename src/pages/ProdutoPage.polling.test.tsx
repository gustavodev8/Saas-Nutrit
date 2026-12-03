import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

vi.mock("@/lib/supabase", () => ({
  fetchContent: vi.fn(async () => null),
  saveContent: vi.fn(async () => true),
}));

import { ContentProvider } from "@/contexts/ContentContext";
import ProdutoPage, { PIX_POLL_INTERVAL_MS, PIX_POLL_MAX_ATTEMPTS } from "@/pages/ProdutoPage";

const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
  const url = String(input);
  if (url.includes("check-cpf-eligible")) {
    return { ok: true, json: async () => ({ eligible: false }) } as Response;
  }
  if (url.includes("create-pix-payment")) {
    return {
      ok: true,
      json: async () => ({
        payment_id: 7,
        qr_code: "QR-CODE",
        qr_code_base64: "BASE64",
        poll_token: "TOKEN",
      }),
    } as Response;
  }
  if (url.includes("check-payment-status")) {
    return { ok: true, json: async () => ({ status: "pending" }) } as Response;
  }
  return { ok: true, json: async () => ({}) } as Response;
});

/** Quantas vezes a Edge Function de status do Pix foi consultada. */
function statusCalls() {
  return fetchMock.mock.calls.filter((call) => String(call[0]).includes("check-payment-status"))
    .length;
}

function renderPage() {
  return render(
    <MemoryRouter initialEntries={["/produto/0"]}>
      <Routes>
        <Route
          path="/produto/:id"
          element={
            <ContentProvider>
              <ProdutoPage />
            </ContentProvider>
          }
        />
      </Routes>
    </MemoryRouter>,
  );
}

describe("ProdutoPage — limite do polling de status do Pix", () => {
  beforeEach(() => {
    fetchMock.mockClear();
    vi.stubGlobal("fetch", fetchMock);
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

    await screen.findByRole("heading", { name: /Guia Completo de Reeducação/i });

    fireEvent.change(screen.getByPlaceholderText("Seu nome completo"), {
      target: { value: "Maria Souza" },
    });
    fireEvent.change(screen.getByPlaceholderText("seu@email.com"), {
      target: { value: "maria@exemplo.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("000.000.000-00"), {
      target: { value: "111.444.777-35" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Gerar Pix/i }));

    await screen.findByText("Pague via Pix");

    // Avança além do limite de tentativas (~2 minutos).
    await act(async () => {
      await vi.advanceTimersByTimeAsync(PIX_POLL_INTERVAL_MS * (PIX_POLL_MAX_ATTEMPTS + 2));
    });

    // O polling parou exatamente no limite.
    expect(statusCalls()).toBe(PIX_POLL_MAX_ATTEMPTS);

    // O usuário recebe a orientação neutra (o webhook ainda pode aprovar).
    expect(await screen.findByText(/Ainda não confirmamos o pagamento/i)).toBeInTheDocument();

    // Mais tempo não gera novas consultas.
    await act(async () => {
      await vi.advanceTimersByTimeAsync(PIX_POLL_INTERVAL_MS * 20);
    });
    expect(statusCalls()).toBe(PIX_POLL_MAX_ATTEMPTS);
  });

  it("mantém intacto o caminho feliz quando o Pix é aprovado", async () => {
    // A segunda consulta de status devolve "approved".
    let statusChecks = 0;
    fetchMock.mockImplementation(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("check-cpf-eligible")) {
        return { ok: true, json: async () => ({ eligible: false }) } as Response;
      }
      if (url.includes("create-pix-payment")) {
        return {
          ok: true,
          json: async () => ({
            payment_id: 7,
            qr_code: "QR-CODE",
            qr_code_base64: "BASE64",
            poll_token: "TOKEN",
          }),
        } as Response;
      }
      if (url.includes("check-payment-status")) {
        statusChecks += 1;
        return {
          ok: true,
          json: async () => ({ status: statusChecks >= 2 ? "approved" : "pending" }),
        } as Response;
      }
      return { ok: true, json: async () => ({}) } as Response;
    });

    renderPage();

    await screen.findByRole("heading", { name: /Guia Completo de Reeducação/i });

    fireEvent.change(screen.getByPlaceholderText("Seu nome completo"), {
      target: { value: "Maria Souza" },
    });
    fireEvent.change(screen.getByPlaceholderText("seu@email.com"), {
      target: { value: "maria@exemplo.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("000.000.000-00"), {
      target: { value: "111.444.777-35" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Gerar Pix/i }));

    await screen.findByText("Pague via Pix");

    await act(async () => {
      await vi.advanceTimersByTimeAsync(PIX_POLL_INTERVAL_MS * 3);
    });

    // Aprovação leva à etapa final e o polling é encerrado.
    expect(await screen.findByText(/Pagamento confirmado/i)).toBeInTheDocument();
    expect(statusCalls()).toBe(2);

    // A elegibilidade é re-verificada depois da aprovação.
    const eligibilityCalls = fetchMock.mock.calls.filter((call) =>
      String(call[0]).includes("check-cpf-eligible"),
    );
    expect(eligibilityCalls).toHaveLength(2);
  });
});
