import { describe, expect, it, vi, beforeEach } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const loginMock = vi.fn();

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: () => ({
    login: loginMock,
    isAuthenticated: false,
    authReady: true,
  }),
}));

import AdminLogin from "@/pages/AdminLogin";

function renderAdminLogin() {
  return render(
    <MemoryRouter>
      <AdminLogin />
    </MemoryRouter>,
  );
}

describe("AdminLogin — anuncio de erro", () => {
  beforeEach(() => {
    loginMock.mockReset();
  });

  it("exibe a falha de login dentro de uma regiao role=alert", async () => {
    loginMock.mockResolvedValue({ ok: false, message: "Credenciais invalidas." });

    renderAdminLogin();

    fireEvent.change(screen.getByLabelText("E-mail"), {
      target: { value: "admin@exemplo.com" },
    });
    fireEvent.change(screen.getByLabelText("Senha"), {
      target: { value: "senha-errada" },
    });
    fireEvent.click(screen.getByRole("button", { name: /entrar no painel/i }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Credenciais invalidas.");
    expect(alert).toHaveAttribute("aria-live", "assertive");
  });

  it("nao renderiza alerta antes de haver erro", () => {
    renderAdminLogin();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("nao anuncia nada quando o login tem sucesso", async () => {
    loginMock.mockResolvedValue({ ok: true });

    renderAdminLogin();

    fireEvent.change(screen.getByLabelText("E-mail"), {
      target: { value: "admin@exemplo.com" },
    });
    fireEvent.change(screen.getByLabelText("Senha"), {
      target: { value: "senha-certa" },
    });
    fireEvent.click(screen.getByRole("button", { name: /entrar no painel/i }));

    await waitFor(() => {
      expect(loginMock).toHaveBeenCalledWith("admin@exemplo.com", "senha-certa");
    });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
