import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import type { Patient } from "@/lib/supabase";
import { PatientMealPlansTab } from "./PatientMealPlansTab";

const save = vi.hoisted(() => vi.fn().mockResolvedValue({ id: 96 }));

vi.mock("@/lib/supabase", () => ({
  fetchMealPlans: vi.fn().mockResolvedValue([]),
  fetchMeasurements: vi.fn().mockResolvedValue([]),
  saveMealPlanAggregate: save,
}));

vi.mock("@/components/admin/StrategyModal", () => ({
  StrategyModal: ({ onConfirm }: { onConfirm: (t: string, s: null, m: null) => void }) => (
    <button onClick={() => onConfirm("Plano Alimentar", null, null)}>confirmar</button>
  ),
}));

describe("PatientMealPlansTab", () => {
  it("grava o plano novo já com as refeições padrão", async () => {
    render(
      <MemoryRouter>
        <PatientMealPlansTab patientId="7" patientRouteId="7" patient={{ id: 7 } as Patient} />
      </MemoryRouter>,
    );

    fireEvent.click((await screen.findAllByRole("button", { name: /novo plano/i }))[0]);
    fireEvent.click(screen.getByText("confirmar"));

    await waitFor(() => expect(save).toHaveBeenCalled());
    const meals = save.mock.calls[0][1];
    expect(meals.map((meal: { meal_name: string }) => meal.meal_name)).toEqual([
      "Café da manhã", "Lanche da manhã", "Almoço", "Lanche da tarde", "Jantar", "Ceia",
    ]);
  });
});
