import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { submitWorkspaceAccessRequest } from "@/lib/workspaceAccessRequests";
import PublicSaaSLandingPage from "./PublicSaaSLandingPage";

vi.mock("@/lib/workspaceAccessRequests", () => ({
  submitWorkspaceAccessRequest: vi.fn(),
}));

describe("PublicSaaSLandingPage", () => {
  it("points login and trial buttons to the real routes and shows the current pricing", () => {
    render(<MemoryRouter><PublicSaaSLandingPage /></MemoryRouter>);

    for (const link of screen.getAllByRole("link", { name: /^Entrar/ })) {
      expect(link).toHaveAttribute("href", "/workspace/login");
    }
    const trialLinks = screen.getAllByRole("link", { name: /teste grátis|Criar meu workspace|Quero minha agenda/i });
    expect(trialLinks.length).toBeGreaterThan(3);
    for (const link of trialLinks) expect(link).toHaveAttribute("href", "/workspace/signup");

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Seu consultório de nutrição/);
    expect(screen.getAllByLabelText(/Prévia ilustrativa do painel/).length).toBeGreaterThan(0);
    expect(screen.getByText("R$79,90")).toBeInTheDocument();
    expect(screen.getAllByText(/30 dias grátis/).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: "Política de privacidade" })).toHaveAttribute("href", "/privacidade");
    expect(screen.queryByLabelText("Nome")).not.toBeInTheDocument();
    expect(submitWorkspaceAccessRequest).not.toHaveBeenCalled();
  });

  it("keeps optional contact requests secondary to public signup", () => {
    render(<MemoryRouter><PublicSaaSLandingPage accessRequestsEnabled /></MemoryRouter>);

    expect(screen.getByRole("button", { name: "Solicitar acesso" })).toBeInTheDocument();
    expect(screen.getByText(/pedido não cria usuário nem workspace/i)).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /Autorizo o uso dos dados profissionais/ })).toBeRequired();
    expect(screen.getByLabelText("Nome")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Contato para privacidade" })).toHaveAttribute("href", "mailto:gustavu.dev@gmail.com");
  });

  it("maps the form fields to the access-request endpoint contract", async () => {
    render(<MemoryRouter><PublicSaaSLandingPage accessRequestsEnabled /></MemoryRouter>);
    fireEvent.change(screen.getByLabelText("Nome"), { target: { value: "Ana Nutricionista" } });
    fireEvent.change(screen.getByLabelText("E-mail profissional"), { target: { value: "ana@example.test" } });
    fireEvent.change(screen.getByLabelText(/Qual área você quer organizar/), { target: { value: "practice_management" } });
    fireEvent.click(screen.getByRole("checkbox", { name: /Autorizo o uso dos dados profissionais/ }));
    fireEvent.click(screen.getByRole("button", { name: "Solicitar acesso" }));

    await waitFor(() => expect(vi.mocked(submitWorkspaceAccessRequest)).toHaveBeenCalledWith({
      applicantName: "Ana Nutricionista",
      professionalEmail: "ana@example.test",
      phone: undefined,
      crn: undefined,
      needCategory: "practice_management",
      consent: true,
      website: "",
    }));
  });

  it("scopes the dark theme to the landing wrapper instead of the whole document", () => {
    const { container } = render(<MemoryRouter><PublicSaaSLandingPage /></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "Ativar modo escuro" }));
    expect(container.querySelector(".nl")).toHaveClass("dark");
    expect(document.documentElement).not.toHaveClass("dark");
  });
});
