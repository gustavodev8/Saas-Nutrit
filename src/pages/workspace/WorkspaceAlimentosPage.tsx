import { useEffect, useState, useRef } from "react";
import { AlertCircle, Apple, ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from "lucide-react";
import { LeafLoader } from "@/components/workspace/LeafLoader";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  PANEL_CARD,
  PANEL_INPUT,
  PANEL_ROW_HOVER,
  PanelHeader,
  PanelPage,
} from "@/components/workspace/WorkspacePage";
import { cn } from "@/lib/utils";
import { FOOD_QUICK_FILTERS, FOOD_SORTS, type FoodQuickFilterId, type FoodSort } from "@/lib/foodCatalog";
import { fetchWorkspaceFoods, fetchWorkspaceFoodCategories, type WorkspaceFood } from "@/lib/workspaceFoods";

const PAGE_SIZE = 50;

function MacroBadge({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${color}`}>
      <span className="font-medium">{label}</span>
      <span>{value.toFixed(1)}g</span>
    </span>
  );
}

function FoodRow({ food }: { food: WorkspaceFood }) {
  return (
    <div className={cn("flex min-h-16 items-center gap-3 border-b border-border/60 px-4 py-3 last:border-0 dark:border-white/10 sm:px-6", PANEL_ROW_HOVER)}>
      <div className="flex-1 min-w-0">
        <p className="truncate text-sm font-semibold text-foreground" title={food.name}>{food.name}</p>
        <p className="truncate text-xs text-muted-foreground">{food.category}</p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-sm font-semibold w-16 text-right">
          {Math.round(food.kcal_per_100g)} <span className="text-xs font-normal text-muted-foreground">kcal</span>
        </span>
        <div className="hidden w-56 items-center gap-1 sm:flex">
          <MacroBadge label="P" value={food.protein_per_100g} color="bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-200" />
          <MacroBadge label="C" value={food.carbs_per_100g} color="bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-200" />
          <MacroBadge label="G" value={food.fat_per_100g} color="bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-200" />
        </div>
      </div>
    </div>
  );
}

export function WorkspaceAlimentosPage() {
  const [foods, setFoods] = useState<WorkspaceFood[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [foodError, setFoodError] = useState(false);
  const [categoryError, setCategoryError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [categories, setCategories] = useState<string[]>([]);
  const [sort, setSort] = useState<FoodSort>("relevance");
  const [quick, setQuick] = useState<FoodQuickFilterId[]>([]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let active = true;
    setCategoryError(false);
    fetchWorkspaceFoodCategories()
      .then((cats) => { if (active) setCategories(cats); })
      .catch(() => { if (active) setCategoryError(true); });
    return () => { active = false; };
  }, [retryKey]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(0);
    }, 350);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [search]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setFoodError(false);
    fetchWorkspaceFoods(debouncedSearch, category, page, { sort, quick })
      .then((result) => {
        if (!active) return;
        setFoods(result.foods);
        setTotal(result.total);
      })
      .catch(() => {
        if (!active) return;
        setFoodError(true);
        setFoods([]);
        setTotal(0);
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [debouncedSearch, category, page, sort, quick, retryKey]);

  const totalPages = Math.ceil(total / PAGE_SIZE);
  const hasFilter = debouncedSearch !== "" || category !== "Todos" || quick.length > 0;

  function clearFilters() {
    setSearch("");
    setDebouncedSearch("");
    setCategory("Todos");
    setQuick([]);
    setSort("relevance");
    setPage(0);
  }

  function toggleQuick(id: FoodQuickFilterId) {
    setQuick((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
    setPage(0);
  }

  return (
    <PanelPage>
      <PanelHeader
        eyebrow="Biblioteca"
        title="Banco de Alimentos"
        subtitle={
          !foodError && total > 0
            ? `${total.toLocaleString("pt-BR")} alimentos — valores por 100g`
            : "Catálogo nutricional — valores por 100g"
        }
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-48 flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            aria-label="Buscar alimentos"
            className={cn(PANEL_INPUT, "bg-background pl-10 dark:bg-[#20332b]")}
            placeholder="Buscar por nome ou grupo: frango grelhado, feijao preto…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={15} className="text-muted-foreground" aria-hidden="true" />
          <select
            aria-label="Filtrar por categoria"
            className="h-11 max-w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-[#20332b]"
            value={category}
            onChange={(e) => { setCategory(e.target.value); setPage(0); }}
          >
            <option value="Todos">Todas as categorias</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
            aria-label="Ordenar alimentos"
            className="h-11 max-w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-[#20332b]"
            value={sort}
            onChange={(e) => { setSort(e.target.value as FoodSort); setPage(0); }}
          >
            {FOOD_SORTS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
        {hasFilter && (
          <Button variant="ghost" onClick={clearFilters} className="h-11 gap-1 rounded-xl">
            <X size={14} /> Limpar
          </Button>
        )}
      </div>

      <div role="group" aria-label="Filtros rápidos por 100g" className="flex flex-wrap gap-2">
        {FOOD_QUICK_FILTERS.map((filter) => (
          <button
            key={filter.id}
            type="button"
            aria-pressed={quick.includes(filter.id)}
            onClick={() => toggleQuick(filter.id)}
            className={cn(
              "h-9 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              quick.includes(filter.id)
                ? "border-primary bg-primary text-primary-foreground"
                : "border-input bg-background text-muted-foreground hover:text-foreground",
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Table header */}
      <div className={cn(PANEL_CARD, "overflow-hidden")}>
        <div className="flex items-center gap-3 border-b border-border/60 bg-muted/40 px-4 py-3 dark:border-white/10 dark:bg-white/5 sm:px-6">
          <span className="flex-1 text-xs font-semibold text-muted-foreground">Alimento</span>
          <span className="text-xs font-semibold text-muted-foreground w-16 text-right">Kcal</span>
          <span className="hidden w-56 text-xs font-semibold text-muted-foreground sm:block">Macros / 100g</span>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-20">
            <LeafLoader label="Carregando alimentos…" />
          </div>
        )}

        {!loading && (foodError || categoryError) && (
          <div role="alert" className="flex min-h-72 flex-col items-center justify-center gap-4 px-4 py-10 text-center sm:px-6">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10 text-destructive"><AlertCircle size={24} aria-hidden="true" /></span>
            <div className="max-w-lg">
              <h2 className="text-lg font-bold text-foreground">Não foi possível carregar os alimentos</h2>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">Verifique sua conexão e tente novamente.</p>
            </div>
            <Button variant="outline" className="h-11 rounded-xl" onClick={() => setRetryKey((key) => key + 1)}>Tentar novamente</Button>
          </div>
        )}

        {!loading && !foodError && !categoryError && foods.length === 0 && (
          <div className="flex min-h-72 flex-col items-center justify-center gap-4 px-4 py-10 text-center sm:px-6">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground dark:bg-white/10"><Apple size={24} aria-hidden="true" /></span>
            <div className="min-w-0 max-w-lg">
              <h2 className="text-lg font-bold text-foreground">{hasFilter ? "Nenhum alimento para estes filtros" : "Nenhum alimento disponível"}</h2>
              <p className="mt-1 break-words text-sm leading-6 text-muted-foreground">
                {hasFilter ? "Tente outro termo ou categoria para consultar os valores nutricionais." : "Os alimentos cadastrados aparecerão aqui quando estiverem disponíveis."}
              </p>
            </div>
            {hasFilter && (
              <Button variant="outline" className="h-11 rounded-xl" onClick={clearFilters}>Limpar filtros</Button>
            )}
          </div>
        )}

        {!loading && !foodError && !categoryError && foods.length > 0 && (
          <div>
            {foods.map((food) => <FoodRow key={food.id} food={food} />)}
          </div>
        )}
      </div>

      {/* Pagination */}
      {!loading && !foodError && !categoryError && totalPages > 1 && (
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            Página {page + 1} de {totalPages}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              aria-label="Página anterior"
              className="h-10 w-10 rounded-xl p-0"
              disabled={page === 0}
              onClick={() => setPage((p) => p - 1)}
            >
              <ChevronLeft size={16} />
            </Button>
            <Button
              variant="outline"
              aria-label="Próxima página"
              className="h-10 w-10 rounded-xl p-0"
              disabled={page >= totalPages - 1}
              onClick={() => setPage((p) => p + 1)}
            >
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      )}
    </PanelPage>
  );
}
