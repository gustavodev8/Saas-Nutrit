import "@testing-library/jest-dom/vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MealSection, type EditorMeal } from "./MealTableEditor";

const fetchSmartSubstitutionsMock = vi.hoisted(() => vi.fn(async () => [] as never[]));
vi.mock("@/lib/supabase", () => ({
  fetchSmartSubstitutions: fetchSmartSubstitutionsMock,
  searchFoodsInSupabase: vi.fn(async () => []),
}));

const calculateSubstitutionsMock = vi.hoisted(() => vi.fn(() => [] as never[]));
vi.mock("@/lib/smartSubstitutions", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/smartSubstitutions")>();
  return { ...actual, calculateSubstitutions: calculateSubstitutionsMock };
});

describe("MealTableEditor — laço de sugestões de substituição", () => {
  it("não recalcula as sugestões a cada render quando a refeição não tem alimentos", async () => {
    // `meal.foods` undefined é o cenário real de uma refeição ainda vazia:
    // o array derivado precisa ter identidade estável, senao o efeito que
    // busca as regras re-dispara a cada render.
    const meal = {
      meal_name: "Café da manhã",
      foods: undefined,
    } as unknown as EditorMeal;

    render(<MealSection meal={meal} idx={0} onUpdate={vi.fn()} onRemove={vi.fn()} />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Substituições/i }));
    });

    await waitFor(() => expect(calculateSubstitutionsMock).toHaveBeenCalled());

    // Dá tempo do laço (se existir) se manifestar em renders adicionais.
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
    });

    // Uma única busca de regras deve bastar: o efeito não pode re-disparar
    // a cada render.
    expect(calculateSubstitutionsMock).toHaveBeenCalledTimes(1);
  });
});
