import { canonicalFoodCategory, searchFoodCatalog, type FoodQuickFilterId, type FoodSort } from "./foodCatalog";
import { loadFoodCatalog } from "./supabase";

export interface WorkspaceFood {
  id: string;
  name: string;
  category: string;
  kcal_per_100g: number;
  protein_per_100g: number;
  carbs_per_100g: number;
  fat_per_100g: number;
  fiber_per_100g?: number | null;
  source?: string | null;
}

const PAGE_SIZE = 50;

async function loadGroupedCatalog() {
  const catalog = await loadFoodCatalog();
  return catalog.map((food) => ({ ...food, category: canonicalFoodCategory(food.category) }));
}

export async function fetchWorkspaceFoods(
  query: string,
  category: string,
  page: number,
  options: { sort?: FoodSort; quick?: readonly FoodQuickFilterId[] } = {},
): Promise<{ foods: WorkspaceFood[]; total: number }> {
  const found = searchFoodCatalog(await loadGroupedCatalog(), { query, category, ...options });
  const foods = found.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE).map((food) => ({
    id: food.id,
    name: food.name,
    category: food.category,
    kcal_per_100g: food.kcal,
    protein_per_100g: food.protein,
    carbs_per_100g: food.carbs,
    fat_per_100g: food.fat,
    fiber_per_100g: food.fiber ?? null,
    source: food.source,
  }));
  return { foods, total: found.length };
}

export async function fetchWorkspaceFoodCategories(): Promise<string[]> {
  const catalog = await loadGroupedCatalog();
  return Array.from(new Set(catalog.map((food) => food.category))).sort((a, b) => a.localeCompare(b, "pt-BR"));
}
