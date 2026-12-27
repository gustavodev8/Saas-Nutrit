import { matchesNormalizedSearch, normalizeSearchText } from "@/lib/normalizedSearch";

export interface CatalogFood {
  name: string;
  category?: string | null;
  search_aliases?: readonly string[] | null;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number | null;
}

export type FoodSort = "relevance" | "name" | "kcal_asc" | "kcal_desc" | "protein_desc";

export const FOOD_SORTS: ReadonlyArray<{ value: FoodSort; label: string }> = [
  { value: "relevance", label: "Mais relevantes" },
  { value: "name", label: "Nome (A a Z)" },
  { value: "kcal_asc", label: "Menos calorias" },
  { value: "kcal_desc", label: "Mais calorias" },
  { value: "protein_desc", label: "Mais proteína" },
];

/** Filtros rápidos por 100 g. */
export const FOOD_QUICK_FILTERS = [
  {
    id: "high-protein",
    label: "Rico em proteína",
    test: (food: CatalogFood) => food.protein >= 15,
  },
  { id: "low-carb", label: "Pouco carboidrato", test: (food: CatalogFood) => food.carbs <= 10 },
  { id: "low-fat", label: "Pouca gordura", test: (food: CatalogFood) => food.fat <= 3 },
  { id: "low-kcal", label: "Poucas calorias", test: (food: CatalogFood) => food.kcal <= 100 },
  {
    id: "high-fiber",
    label: "Rico em fibras",
    test: (food: CatalogFood) => (food.fiber ?? 0) >= 5,
  },
] as const;

export type FoodQuickFilterId = (typeof FOOD_QUICK_FILTERS)[number]["id"];

const collator = new Intl.Collator("pt-BR");

// O catálogo veio de várias fontes: a mesma categoria aparece no singular, no plural
// e com letras perdidas ("Latic?nio"). A tela mostra um grupo único para cada uma.
const CATEGORY_GROUPS: ReadonlyArray<[RegExp, string]> = [
  [/^frutas?\b/, "Frutas"],
  [/^(vegetal|verduras)\b/, "Verduras e legumes"],
  [/^leguminosas?\b/, "Leguminosas"],
  [/^carnes\b/, "Carnes e aves"],
  [/^(latic|leite\b|ovos\b)/, "Leite, queijos e ovos"],
  [/(^gordura|leos e gorduras)/, "Óleos e gorduras"],
  [/^(cereais|paes|p es)\b/, "Cereais, pães e massas"],
  [/^(alimentos preparados|outros alimentos)/, "Preparados e industrializados"],
  [/^bebidas?\b/, "Bebidas"],
  [/^prote/, "Proteínas e suplementos"],
  [/^outros?$/, "Outros"],
];

export function canonicalFoodCategory(category: string): string {
  const key = normalizeSearchText(category);
  return CATEGORY_GROUPS.find(([pattern]) => pattern.test(key))?.[1] ?? category;
}

/** Quanto menor, mais perto do que foi digitado. */
function relevance(food: CatalogFood, query: string): number {
  const name = normalizeSearchText(food.name);
  if (name === query) return 0;
  if (name.startsWith(`${query} `)) return 1;
  if (name.startsWith(query)) return 2;
  if (` ${name} `.includes(` ${query} `)) return 3;
  const first = query.split(" ")[0];
  return name.startsWith(first) ? 4 : 5;
}

export function searchFoodCatalog<T extends CatalogFood>(
  foods: readonly T[],
  options: {
    query?: string;
    category?: string;
    sort?: FoodSort;
    quick?: readonly FoodQuickFilterId[];
  } = {},
): T[] {
  const { query = "", category, sort = "relevance", quick = [] } = options;
  const normalized = normalizeSearchText(query);
  const active = FOOD_QUICK_FILTERS.filter((filter) => quick.includes(filter.id));

  const found = foods.filter(
    (food) =>
      (!category || category === "Todos" || food.category === category) &&
      active.every((filter) => filter.test(food)) &&
      (!query.trim() ||
        matchesNormalizedSearch(
          {
            name: food.name,
            search_text: food.category,
            search_aliases: food.search_aliases,
            search_ranges: {
              kcal: food.kcal,
              protein: food.protein,
              carbs: food.carbs,
              fat: food.fat,
              fiber: food.fiber,
            },
          },
          query,
        )),
  );

  const byName = (a: T, b: T) => collator.compare(a.name, b.name);
  if (sort === "kcal_asc") return found.sort((a, b) => a.kcal - b.kcal || byName(a, b));
  if (sort === "kcal_desc") return found.sort((a, b) => b.kcal - a.kcal || byName(a, b));
  if (sort === "protein_desc") return found.sort((a, b) => b.protein - a.protein || byName(a, b));
  if (sort === "name" || !normalized) return found.sort(byName);

  const score = new Map(found.map((food) => [food, relevance(food, normalized)]));
  return found.sort(
    (a, b) =>
      (score.get(a) ?? 0) - (score.get(b) ?? 0) || a.name.length - b.name.length || byName(a, b),
  );
}
