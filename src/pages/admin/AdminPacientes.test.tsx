import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

vi.mock("@/lib/supabase", () => ({
  fetchPatients: vi.fn().mockResolvedValue([
    {
      id: 7,
      name: "Ana Souza",
      email: "ana@exemplo.com",
      phone: "(75) 99999-0000",
      gender: "female",
      created_at: "2026-01-10T12:00:00.000Z",
    },
  ]),
  fetchPatientOperationalIndicators: vi.fn().mockResolvedValue({
    withoutNextBookingIds: [],
    withoutActiveMealPlanIds: [],
    pendingExamRequestPatientIds: [],
    lastInteractionDates: {},
    nextBookingDates: {},
    nextReturnDates: {},
  }),
  deletePatient: vi.fn().mockResolvedValue(true),
  upsertPatient: vi.fn().mockResolvedValue({ ok: true }),
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

import AdminPacientes from "@/pages/admin/AdminPacientes";

describe("AdminPacientes — visibilidade do botao de excluir", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("o botao de excluir fica visivel ao receber foco pelo teclado", async () => {
    render(
      <MemoryRouter>
        <AdminPacientes />
      </MemoryRouter>,
    );

    const deleteButton = await screen.findByRole("button", { name: "Excluir" });

    // Sem `focus:opacity-100` o botao ficaria invisivel (opacity-0) para quem
    // navega por teclado, tornando a acao de exclusao inalcancavel.
    expect(deleteButton.className).toContain("focus:opacity-100");
    expect(deleteButton.className).toContain("focus-visible:opacity-100");

    // E o botao precisa ser realmente focavel.
    deleteButton.focus();
    await waitFor(() => {
      expect(document.activeElement).toBe(deleteButton);
    });
  });
});
