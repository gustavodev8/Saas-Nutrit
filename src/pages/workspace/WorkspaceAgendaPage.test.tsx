import { describe, expect, it, vi, beforeEach } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const mocks = vi.hoisted(() => ({
  auth: vi.fn(),
  fetchRecentConsultations: vi.fn(),
}));

vi.mock("@/contexts/WorkspaceAuthContext", () => ({
  useWorkspaceAuth: mocks.auth,
}));

vi.mock("@/lib/workspaceConsultations", () => ({
  fetchRecentConsultations: mocks.fetchRecentConsultations,
  CONSULTATION_TYPE_LABELS: { avaliacao: "Avaliação", retorno: "Retorno" },
  CONSULTATION_STATUS_META: {
    agendada: { label: "Agendada", cls: "" },
    realizada: { label: "Realizada", cls: "" },
    cancelada: { label: "Cancelada", cls: "" },
  },
}));

vi.mock("@/components/workspace/WorkspaceReservationsPanel", () => ({
  WorkspaceReservationsPanel: () => <p>Painel de reservas</p>,
}));

import WorkspaceAgendaPage from "@/pages/workspace/WorkspaceAgendaPage";

function renderPage() {
  return render(
    <MemoryRouter initialEntries={["/workspace/agenda"]}>
      <WorkspaceAgendaPage />
    </MemoryRouter>,
  );
}

describe("WorkspaceAgendaPage — padrao de abas acessivel", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.auth.mockReturnValue({
      membership: { workspaceId: "workspace-a" },
    });
    mocks.fetchRecentConsultations.mockResolvedValue([]);
  });

  it("as abas declaram aria-controls e ids proprios", async () => {
    renderPage();

    const reservasTab = screen.getByRole("tab", { name: /reservas/i });
    const consultasTab = screen.getByRole("tab", { name: /consultas/i });

    expect(reservasTab).toHaveAttribute("id", "agenda-tab-reservas");
    expect(reservasTab).toHaveAttribute("aria-controls", "agenda-tabpanel");
    expect(consultasTab).toHaveAttribute("id", "agenda-tab-consultas");
    expect(consultasTab).toHaveAttribute("aria-controls", "agenda-tabpanel");
  });

  it("existe um role=tabpanel e ele e rotulado pela aba ativa", () => {
    renderPage();

    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveAttribute("id", "agenda-tabpanel");
    expect(panel).toHaveAttribute("aria-labelledby", "agenda-tab-reservas");
  });

  it("ao trocar de aba, o rotulo do painel acompanha a aba ativa", () => {
    renderPage();

    fireEvent.click(screen.getByRole("tab", { name: /consultas/i }));

    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveAttribute("aria-labelledby", "agenda-tab-consultas");
    expect(screen.getByRole("tab", { name: /consultas/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("todo aria-controls de aba aponta para um elemento existente", () => {
    renderPage();

    for (const tab of screen.getAllByRole("tab")) {
      const controls = tab.getAttribute("aria-controls");
      expect(controls).toBeTruthy();
      expect(document.getElementById(controls!)).not.toBeNull();
    }
  });
});
