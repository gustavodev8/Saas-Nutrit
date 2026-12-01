import { describe, expect, it, vi, beforeEach } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const loginWithCredentialsMock = vi.fn();

vi.mock("@/contexts/usePatientPortalAuth", () => ({
  usePatientPortalAuth: () => ({
    userEmail: null,
    patient: null,
    loginWithCredentials: loginWithCredentialsMock,
    authReady: true,
    patientReady: true,
  }),
}));

vi.mock("@/contexts/usePatientPortalSettings", () => ({
  usePatientPortalSettings: () => ({
    settings: {
      branding: {
        portalTitle: "Portal do Paciente",
        welcomeMessage: "Acompanhe sua evolucao.",
        supportLabel: "Fale com o suporte",
      },
    },
  }),
}));

import PatientPortalLogin from "@/pages/portal/PatientPortalLogin";

function renderPortalLogin(url = "/portal/login") {
  return render(<MemoryRouter initialEntries={[url]}>{<PatientPortalLogin />}</MemoryRouter>);
}

describe("PatientPortalLogin — anuncio de erro", () => {
  beforeEach(() => {
    loginWithCredentialsMock.mockReset();
  });

  it("anuncia falha de login com role=alert e aria-live assertive", async () => {
    loginWithCredentialsMock.mockResolvedValue({
      ok: false,
      message: "Usuario ou senha invalidos.",
    });

    renderPortalLogin();

    fireEvent.change(screen.getByLabelText("Login"), { target: { value: "joao" } });
    fireEvent.change(screen.getByLabelText("Senha"), { target: { value: "errada" } });
    fireEvent.click(screen.getByRole("button", { name: /entrar no portal/i }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Usuario ou senha invalidos.");
    expect(alert).toHaveAttribute("aria-live", "assertive");
  });

  it("usa role=status (nao alert) em feedback de sucesso", async () => {
    loginWithCredentialsMock.mockResolvedValue({ ok: true, message: "Acesso liberado." });

    renderPortalLogin();

    fireEvent.change(screen.getByLabelText("Login"), { target: { value: "joao" } });
    fireEvent.change(screen.getByLabelText("Senha"), { target: { value: "certa" } });
    fireEvent.click(screen.getByRole("button", { name: /entrar no portal/i }));

    const status = await screen.findByRole("status");
    expect(status).toHaveTextContent("Acesso liberado.");
    expect(status).toHaveAttribute("aria-live", "polite");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("trata a mensagem informativa de acesso negado como status nao-alerta", () => {
    renderPortalLogin("/portal/login?status=sem-acesso");

    const status = screen.getByRole("status");
    expect(status).toHaveTextContent(/nao esta vinculado a um paciente/i);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("nao renderiza feedback antes do envio", () => {
    renderPortalLogin();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
