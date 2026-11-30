import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import WorkspaceAgendaPage from "./WorkspaceAgendaPage";

const mocks = vi.hoisted(() => ({
  fetchRecentConsultations: vi.fn(),
  fetchWorkspaceBookings: vi.fn(),
  fetchBlockedDates: vi.fn(),
}));

vi.mock("@/contexts/WorkspaceAuthContext", () => ({
  useWorkspaceAuth: () => ({ membership: { workspaceId: "workspace-a" } }),
}));
vi.mock("@/lib/workspaceConsultations", async (importOriginal) => {
  const original = await importOriginal<typeof import("@/lib/workspaceConsultations")>();
  return { ...original, fetchRecentConsultations: mocks.fetchRecentConsultations };
});
vi.mock("@/lib/workspaceBookings", async (importOriginal) => {
  const original = await importOriginal<typeof import("@/lib/workspaceBookings")>();
  return {
    ...original,
    fetchWorkspaceBookings: mocks.fetchWorkspaceBookings,
    fetchBlockedDates: mocks.fetchBlockedDates,
  };
});

function renderPage() {
  return render(<MemoryRouter><WorkspaceAgendaPage /></MemoryRouter>);
}

describe("WorkspaceAgendaPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.fetchWorkspaceBookings.mockResolvedValue([]);
    mocks.fetchBlockedDates.mockResolvedValue([]);
    mocks.fetchRecentConsultations.mockResolvedValue([]);
  });

  it("defaults to the Reservas view with its empty state and folgas block", async () => {
    renderPage();
    expect(await screen.findByRole("heading", { name: "Nenhuma reserva ainda" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Datas bloqueadas (folgas)" })).toBeInTheDocument();
    expect(mocks.fetchWorkspaceBookings).toHaveBeenCalledWith("workspace-a");
    expect(screen.getByRole("tab", { name: "Reservas" })).toHaveAttribute("aria-selected", "true");
  });

  it("directs an empty workspace to patients on the Consultas view", async () => {
    renderPage();
    fireEvent.click(await screen.findByRole("tab", { name: "Consultas" }));
    expect(await screen.findByRole("heading", { name: "Nenhuma consulta registrada" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ir para pacientes" })).toHaveAttribute("href", "/workspace/patients");
    expect(mocks.fetchRecentConsultations).toHaveBeenCalledWith("workspace-a", 100);
  });

  it("distinguishes an empty filter and restores all consultations", async () => {
    mocks.fetchRecentConsultations.mockResolvedValue([{
      id: 1, patient_id: 7, patient_name: "Ana Silva", consulted_at: "2026-11-20",
      type: "retorno", status: "realizada", duration_min: 45, notes: null,
    }]);
    renderPage();
    fireEvent.click(await screen.findByRole("tab", { name: "Consultas" }));
    expect(await screen.findByText("Ana Silva")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Todas" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Agendada (0)" }));
    expect(screen.getByRole("button", { name: "Agendada (0)" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Todas" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("heading", { name: "Nenhuma consulta neste filtro" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Ir para pacientes" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Ver todas as consultas" }));
    expect(screen.getByRole("button", { name: "Todas" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Ana Silva")).toBeInTheDocument();
  });

  it("lists upcoming reservations with status actions", async () => {
    const future = "2099-01-15";
    mocks.fetchWorkspaceBookings.mockResolvedValue([{
      id: "b1", workspace_id: "workspace-a", service_id: "s1",
      patient_name: "João Souza", patient_email: "joao@example.com", patient_phone: null,
      booking_date: future, booking_time: "09:00:00", status: "confirmed",
      mp_payment_id: null, total_amount_cents: 15000, platform_fee_cents: 0, repasse_amount_cents: 0,
      repasse_status: "pending", service_duration_min: 60, created_at: "2026-11-01T00:00:00Z",
    }]);
    renderPage();
    expect(await screen.findByText("João Souza")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Próximas \(1\)/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Realizada/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Faltou/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Cancelar/ })).toBeInTheDocument();
    await waitFor(() => expect(mocks.fetchBlockedDates).toHaveBeenCalledWith("workspace-a"));
  });
});
