import { describe, expect, it } from "vitest";
import { canonicalFoodCategory, searchFoodCatalog } from "./foodCatalog";
import { filterExerciseSuggestions } from "./workoutExerciseSuggestions";

const food = (name: string, extra: Partial<Parameters<typeof searchFoodCatalog>[0][number]> = {}) =>
  ({ name, category: "Cereais", kcal: 100, protein: 5, carbs: 20, fat: 1, fiber: 1, ...extra });

const foods = [
  food("Óleo para tempero", { category: "Gorduras", kcal: 884, fat: 100, carbs: 0 }),
  food("Arroz integral, cozido"),
  food("Arroz"),
  food("Bolinho de arroz"),
  food("Feijão-preto cozido", { category: "Leguminosas", fiber: 8 }),
  food("Frango, peito, grelhado", { category: "Carnes", protein: 32, carbs: 0, fat: 2, kcal: 159 }),
  food("Ovo de galinha"),
  food("Limão tahiti", { kcal: 32 }),
  food("Pão francês"),
];
const names = (options: Parameters<typeof searchFoodCatalog>[1]) =>
  searchFoodCatalog(foods, options).map((item) => item.name);

describe("searchFoodCatalog", () => {
  it.each([
    ["feijao preto", "Feijão-preto cozido"],
    ["FEIJÃO, PRETO", "Feijão-preto cozido"],
    ["feijaopreto", "Feijão-preto cozido"],
    ["peito de frango", "Frango, peito, grelhado"],
    ["frango.grelhado!", "Frango, peito, grelhado"],
    ["oleo", "Óleo para tempero"],
    ["ovos", "Ovo de galinha"],
    ["limoes", "Limão tahiti"],
    ["paes", "Pão francês"],
  ])("finds %s", (query, expected) => {
    expect(names({ query })[0]).toBe(expected);
  });

  it("lists the closest names first", () => {
    expect(names({ query: "arroz" })).toEqual(["Arroz", "Arroz integral, cozido", "Bolinho de arroz"]);
  });

  it("searches the category too", () => {
    expect(names({ query: "leguminosas" })).toEqual(["Feijão-preto cozido"]);
  });

  it("combines quick filters, category and sorting", () => {
    expect(names({ quick: ["high-protein", "low-carb"] })).toEqual(["Frango, peito, grelhado"]);
    expect(names({ quick: ["high-fiber"] })).toEqual(["Feijão-preto cozido"]);
    expect(names({ category: "Carnes", query: "arroz" })).toEqual([]);
    expect(names({ sort: "kcal_desc" })[0]).toBe("Óleo para tempero");
    expect(names({ sort: "kcal_asc" })[0]).toBe("Limão tahiti");
  });
});

describe("exercise search", () => {
  it.each([
    ["triceps corda", "Tríceps corda"],
    ["corda, triceps", "Tríceps corda"],
    ["legpress", "Leg press"],
    ["elevacao pelvica", "Elevação pélvica"],
    ["panturrilhas", "Panturrilha em pé"],
  ])("finds %s", (query, expected) => {
    expect(filterExerciseSuggestions(query, [], 5)).toContain(expected);
  });

  it("filters by muscle group", () => {
    const result = filterExerciseSuggestions("", ["Meu exercício"], 40, "Bíceps");
    expect(result).toContain("Rosca direta");
    expect(result).not.toContain("Meu exercício");
    expect(result).not.toContain("Supino reto");
  });
});

describe("canonicalFoodCategory", () => {
  it.each([
    ["Fruta", "Frutas"],
    ["Frutas e derivados", "Frutas"],
    ["Verduras, hortali?as e derivados", "Verduras e legumes"],
    ["Leguminosa", "Leguminosas"],
    ["Latic?nio", "Leite, queijos e ovos"],
    ["Ovos e laticínios", "Leite, queijos e ovos"],
    ["?leos e gorduras", "Óleos e gorduras"],
    ["Gordura", "Óleos e gorduras"],
    ["Pães, bolos e biscoitos", "Cereais, pães e massas"],
    ["Prote?na", "Proteínas e suplementos"],
    ["Carnes e derivados", "Carnes e aves"],
    ["Personalizado", "Personalizado"],
    ["Pescados e frutos do mar", "Pescados e frutos do mar"],
  ])("groups %s", (raw, expected) => {
    expect(canonicalFoodCategory(raw)).toBe(expected);
  });
});
