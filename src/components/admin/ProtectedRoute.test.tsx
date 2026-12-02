import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

const useAuthMock = vi.fn();

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: () => useAuthMock(),
}));

import ProtectedRoute from "@/components/admin/ProtectedRoute";

function renderProtectedRoute() {
  return render(
    <MemoryRouter initialEntries={["/admin"]}>
      <Routes>
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <p>Conteudo protegido</p>
            </ProtectedRoute>
          }
        />
        <Route path="/admin/login" element={<p>Tela de login</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("ProtectedRoute", () => {
  beforeEach(() => {
    useAuthMock.mockReset();
  });

  it("mostra um loader com status acessivel enquanto verifica a autenticacao", () => {
    useAuthMock.mockReturnValue({ isAuthenticated: false, authReady: false });

    const { container } = renderProtectedRoute();

    // A tela nao pode ficar em branco: o usuario precisa de um sinal de
    // "carregando" (visivel e anunciado).
    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Verificando acesso...");
    expect(container.textContent).not.toBe("");

    // E nada do conteudo protegido deve aparecer antes da verificacao.
    expect(screen.queryByText("Conteudo protegido")).not.toBeInTheDocument();
  });

  it("redireciona para o login quando o usuario nao esta autenticado", () => {
    useAuthMock.mockReturnValue({ isAuthenticated: false, authReady: true });

    renderProtectedRoute();

    expect(screen.getByText("Tela de login")).toBeInTheDocument();
    expect(screen.queryByText("Conteudo protegido")).not.toBeInTheDocument();
  });

  it("renderiza os filhos quando o usuario esta autenticado", () => {
    useAuthMock.mockReturnValue({ isAuthenticated: true, authReady: true });

    renderProtectedRoute();

    expect(screen.getByText("Conteudo protegido")).toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
