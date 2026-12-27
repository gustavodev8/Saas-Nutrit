import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  searchFoodsInSupabase: vi.fn(),
  fetchFoodsFromSupabase: vi.fn(),
  fetchCustomFoods: vi.fn(),
  saveCustomFood: vi.fn(),
  searchOpenFoodFacts: vi.fn(),
}));

// `searchFoodsInSupabase` é a única entrada de busca do componente: ela já
// resolve a query no servidor. `fetchFoodsFromSupabase` fica exposta para
// garantir que a busca sem filtro (tabela inteira) nunca seja usada.
vi.mock("@/lib/supabase", () => ({
  searchFoodsInSupabase: mocks.searchFoodsInSupabase,
  fetchFoodsFromSupabase: mocks.fetchFoodsFromSupabase,
}));

vi.mock("@/components/admin/customFoods", () => ({
  fetchCustomFoods: mocks.fetchCustomFoods,
  saveCustomFood: mocks.saveCustomFood,
}));

vi.mock("@/lib/openFoodFacts", () => ({ searchOpenFoodFacts: mocks.searchOpenFoodFacts }));

import { FoodSearchInput } from "./FoodSearchInput";

function food(overrides: Partial<{ id: string; name: string; category: string }> = {}) {
  return {
    id: "food-1",
    name: "Arroz integral",
    category: "Cereais",
    kcal: 124,
    protein: 2.6,
    carbs: 25.8,
    fat: 1,
    ...overrides,
  };
}

describe("FoodSearchInput search requests", () => {
  beforeEach(() => {
    mocks.searchFoodsInSupabase.mockReset().mockResolvedValue([food()]);
    mocks.fetchFoodsFromSupabase.mockReset().mockResolvedValue([food()]);
    mocks.fetchCustomFoods.mockReset().mockResolvedValue([]);
    mocks.saveCustomFood.mockReset();
    mocks.searchOpenFoodFacts.mockReset().mockResolvedValue([]);
  });

  afterEach(() => vi.useRealTimers());

  it("does not search the catalog until the query reaches two characters", async () => {
    render(<FoodSearchInput value="" onSelect={vi.fn()} onCustomName={vi.fn()} />);
    const input = screen.getByPlaceholderText("Buscar alimento...");

    fireEvent.change(input, { target: { value: "a" } });
    await act(async () => { await Promise.resolve(); });

    expect(mocks.searchFoodsInSupabase).not.toHaveBeenCalled();
    expect(mocks.fetchCustomFoods).not.toHaveBeenCalled();
    expect(mocks.fetchFoodsFromSupabase).not.toHaveBeenCalled();
  });

  it("queries the catalog filtered by the typed term instead of loading the full table", async () => {
    render(<FoodSearchInput value="" onSelect={vi.fn()} onCustomName={vi.fn()} />);
    const input = screen.getByPlaceholderText("Buscar alimento...");

    fireEvent.change(input, { target: { value: "arroz" } });
    await act(async () => { await Promise.resolve(); });

    await waitFor(() => {
      expect(mocks.searchFoodsInSupabase).toHaveBeenCalledTimes(1);
    });
    expect(mocks.searchFoodsInSupabase).toHaveBeenCalledWith("arroz");
    // A busca sem filtro carregaria a tabela inteira: nunca pode ser usada.
    expect(mocks.fetchFoodsFromSupabase).not.toHaveBeenCalled();
  });

  it("shows the matching catalog results in the dropdown", async () => {
    render(<FoodSearchInput value="" onSelect={vi.fn()} onCustomName={vi.fn()} />);
    const input = screen.getByPlaceholderText("Buscar alimento...");

    fireEvent.change(input, { target: { value: "arroz" } });
    await act(async () => { await Promise.resolve(); });

    expect(await screen.findByText("Arroz integral")).toBeVisible();
    expect(screen.getByText("1 local · 0 externo")).toBeVisible();
  });

  it("waits for the debounce window before hitting the external food database", async () => {
    vi.useFakeTimers();
    render(<FoodSearchInput value="" onSelect={vi.fn()} onCustomName={vi.fn()} />);
    const input = screen.getByPlaceholderText("Buscar alimento...");

    fireEvent.change(input, { target: { value: "arroz" } });
    // A consulta externa só é agendada depois que a busca local resolve.
    await act(async () => { await vi.advanceTimersByTimeAsync(0); });
    expect(mocks.searchOpenFoodFacts).not.toHaveBeenCalled();

    await act(async () => { await vi.advanceTimersByTimeAsync(599); });
    expect(mocks.searchOpenFoodFacts).not.toHaveBeenCalled();

    await act(async () => { await vi.advanceTimersByTimeAsync(1); });
    expect(mocks.searchOpenFoodFacts).toHaveBeenCalledTimes(1);
    expect(mocks.searchOpenFoodFacts).toHaveBeenCalledWith("arroz", expect.any(AbortSignal));
  });

  it("keeps the custom-food lookup scoped to the workspace when a scope is provided", async () => {
    render(<FoodSearchInput value="" onSelect={vi.fn()} onCustomName={vi.fn()} storageScope="workspace-a" />);
    const input = screen.getByPlaceholderText("Buscar alimento...");

    fireEvent.change(input, { target: { value: "arroz" } });
    await act(async () => { await Promise.resolve(); });

    await waitFor(() => {
      expect(mocks.fetchCustomFoods).toHaveBeenCalledTimes(1);
    });
    expect(mocks.fetchCustomFoods).toHaveBeenCalledWith("workspace-a");
  });

  it("ignores the answer of an older search that arrives late", async () => {
    let finishOlder: (foods: unknown[]) => void = () => {};
    mocks.searchFoodsInSupabase.mockReset()
      .mockImplementationOnce(() => new Promise((resolve) => { finishOlder = resolve; }))
      .mockResolvedValue([food({ name: "Arroz integral" })]);
    render(<FoodSearchInput value="" onSelect={vi.fn()} onCustomName={vi.fn()} />);
    const input = screen.getByPlaceholderText("Buscar alimento...");

    fireEvent.change(input, { target: { value: "ar" } });
    fireEvent.change(input, { target: { value: "arroz" } });
    expect(await screen.findByText("Arroz integral")).toBeVisible();

    await act(async () => { finishOlder([food({ name: "Óleo para tempero" })]); });

    expect(screen.queryByText("Óleo para tempero")).not.toBeInTheDocument();
    expect(screen.getByText("Arroz integral")).toBeVisible();
  });
});
