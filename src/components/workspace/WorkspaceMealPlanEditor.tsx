import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  AlertTriangle,
  Check,
  ChevronDown,
  FileText,
  Flame,
  ChevronUp,
  Copy,
  Loader2,
  Plus,
  Save,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUnsavedChangesGuard } from "@/hooks/useUnsavedChangesGuard";
import { cn } from "@/lib/utils";
import { PANEL_CARD } from "@/components/workspace/WorkspacePage";
import {
  getMealCalorieTargets,
  MealSection,
  sumFoods,
  type EditorMeal,
} from "@/components/admin/MealTableEditor";
import { calculateFoodMacros } from "@/lib/calculateFoodMacros";
import {
  WorkspaceDietPlanningSection,
  type WorkspaceEnergyProfile,
} from "@/components/workspace/WorkspaceDietPlanningSection";
import { mealAdherence } from "@/lib/mealAdherence";
import { summarizeWorkspaceMealPlan } from "@/lib/workspaceMealPlanSummary";
import type { AlternativeMeal, MealFood } from "@/lib/supabase";
import type {
  WorkspaceMeal,
  WorkspaceMealFood,
  WorkspaceMealPlanInput,
} from "@/lib/workspaceMealPlans";

interface WorkspaceMealPlanEditorProps {
  workspaceId: string;
  scopeKey: string;
  initialPlan: WorkspaceMealPlanInput;
  onSave: (input: WorkspaceMealPlanInput) => Promise<void>;
  saving?: boolean;
  onAutosave?: (input: WorkspaceMealPlanInput) => Promise<void>;
  canAutosave?: boolean;
  /** Dados do paciente para o motor de planejamento dietético; `undefined` oculta o painel. */
  energyProfile?: WorkspaceEnergyProfile | null;
}

function clonePlan(plan: WorkspaceMealPlanInput): WorkspaceMealPlanInput {
  return {
    ...plan,
    meals: plan.meals.map((meal) => ({
      ...meal,
      foods: (meal.foods ?? []).map((food: WorkspaceMealFood) => ({ ...food })),
      alternative_meals: (meal.alternative_meals ?? []).map((alternative) => ({
        ...alternative,
        foods: (alternative.foods ?? []).map((food) => ({ ...food })),
      })),
      substitution_items: (meal.substitution_items ?? []).map((item) => ({ ...item })),
    })),
  };
}

function displayNumber(value?: number): string {
  return value == null ? "" : String(value);
}

function numeric(value: string): number | undefined {
  if (!value.trim()) return undefined;
  const parsed = Number(value.replace(",", "."));
  return Number.isFinite(parsed) ? parsed : undefined;
}

const nutritionNumber = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

function toEditorMeal(meal: WorkspaceMeal): EditorMeal {
  // Keep workspace and row identifiers on the runtime object while adapting the
  // legacy editor's public shape; MealSection updates nested foods by spreading.
  return {
    ...meal,
    foods: (meal.foods ?? []).map((food) => ({ ...food })),
    alternative_meals: (meal.alternative_meals ?? []).map((alternative) => ({
      ...alternative,
      foods: (alternative.foods ?? []).map((food) => ({ ...food })),
    })),
    substitution_items: (meal.substitution_items ?? []).map((item) => ({ ...item })),
  } as EditorMeal;
}

function fromEditorMeal(meal: EditorMeal, current: WorkspaceMeal, index: number): WorkspaceMeal {
  return {
    ...current,
    ...meal,
    workspace_id: current.workspace_id,
    plan_id: current.plan_id,
    id: current.id,
    sort_order: index,
    foods: (meal.foods ?? []).map((food) => ({
      ...food,
      workspace_id: food.workspace_id ?? current.workspace_id,
    })),
    alternative_meals: (meal.alternative_meals ?? []).map((alternative) => ({
      ...alternative,
      foods: (alternative.foods ?? []).map((food) => ({ ...food })),
    })) as AlternativeMeal[],
    substitution_items: (meal.substitution_items ?? []).map((item) => ({ ...item })),
  };
}

function blankMeal(plan: WorkspaceMealPlanInput): WorkspaceMeal {
  const template = plan.meals[0];
  return {
    workspace_id: template?.workspace_id ?? "",
    plan_id: plan.id ?? template?.plan_id ?? 0,
    meal_name: `Refeição ${plan.meals.length + 1}`,
    foods: [],
    alternative_meals: [],
    substitution_items: [],
    sort_order: plan.meals.length,
  };
}

export function WorkspaceMealPlanEditor({
  workspaceId,
  scopeKey,
  initialPlan,
  onSave,
  saving = false,
  onAutosave,
  canAutosave = false,
  energyProfile,
}: WorkspaceMealPlanEditorProps) {
  const [draft, setDraft] = useState(() => clonePlan(initialPlan));
  const [error, setError] = useState("");
  const [showDetails, setShowDetails] = useState(false);
  const [autosaveState, setAutosaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [lastSavedAt, setLastSavedAt] = useState("");
  const lastSavedSnapshotRef = useRef<string>(JSON.stringify(initialPlan));
  const autosaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onAutosaveRef = useRef(onAutosave);
  onAutosaveRef.current = onAutosave;
  useUnsavedChangesGuard(JSON.stringify(draft) !== lastSavedSnapshotRef.current);
  const summary = useMemo(() => summarizeWorkspaceMealPlan(draft), [draft]);
  const mainTotals = useMemo(
    () =>
      sumFoods(
        draft.meals.flatMap((meal) => (meal.foods ?? []).map((food) => calculateFoodMacros(food))),
      ),
    [draft.meals],
  );
  const calorieTargets = useMemo(
    () => getMealCalorieTargets(draft.meals, draft.daily_calories),
    [draft.meals, draft.daily_calories],
  );

  useEffect(() => {
    setDraft(clonePlan(initialPlan));
    setError("");
    lastSavedSnapshotRef.current = JSON.stringify(initialPlan);
    setAutosaveState("idle");
  }, [initialPlan, scopeKey]);

  useEffect(() => {
    if (!canAutosave) return;
    const serialized = JSON.stringify(draft);
    if (serialized === lastSavedSnapshotRef.current) return; // nada mudou
    if (saving) return; // não concorrer com salvamento manual
    if (autosaveTimerRef.current) clearTimeout(autosaveTimerRef.current);
    autosaveTimerRef.current = setTimeout(() => {
      const fn = onAutosaveRef.current;
      if (!fn) return;
      setAutosaveState("saving");
      void fn(draft)
        .then(() => {
          lastSavedSnapshotRef.current = serialized;
          setAutosaveState("saved");
          setLastSavedAt(
            new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
          );
        })
        .catch(() => setAutosaveState("error"));
    }, 2500);
    return () => {
      if (autosaveTimerRef.current) clearTimeout(autosaveTimerRef.current);
    };
  }, [draft, canAutosave, saving]);

  const updateMeal = (index: number, updated: EditorMeal) =>
    setDraft((current) => ({
      ...current,
      meals: current.meals.map((meal, mealIndex) =>
        mealIndex === index ? fromEditorMeal(updated, meal, index) : meal,
      ),
    }));

  const moveMeal = (index: number, direction: -1 | 1) =>
    setDraft((current) => {
      const target = index + direction;
      if (target < 0 || target >= current.meals.length) return current;
      const meals = [...current.meals];
      [meals[index], meals[target]] = [meals[target], meals[index]];
      return {
        ...current,
        meals: meals.map((meal, mealIndex) => ({ ...meal, sort_order: mealIndex })),
      };
    });

  const duplicateMeal = (index: number) =>
    setDraft((current) => {
      const original = current.meals[index];
      const clone: WorkspaceMeal = {
        ...original,
        id: undefined,
        meal_name: `${original.meal_name} (cópia)`,
        foods: (original.foods ?? []).map((food: WorkspaceMealFood) => {
          const { id: _foodId, ...rest } = food;
          return rest;
        }),
        alternative_meals: (original.alternative_meals ?? []).map((alt) => ({
          ...alt,
          foods: (alt.foods ?? []).map((food) => ({ ...food })),
        })) as AlternativeMeal[],
        substitution_items: (original.substitution_items ?? []).map((item) => ({ ...item })),
      };
      const meals = [...current.meals];
      meals.splice(index + 1, 0, clone);
      return {
        ...current,
        meals: meals.map((meal, mealIndex) => ({ ...meal, sort_order: mealIndex })),
      };
    });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (autosaveTimerRef.current) clearTimeout(autosaveTimerRef.current);
    setError("");
    try {
      await onSave(draft);
      lastSavedSnapshotRef.current = JSON.stringify(draft);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Não foi possível salvar o plano.");
    }
  };

  return (
    <form
      data-tour="meal-plan-form"
      onSubmit={handleSubmit}
      className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_300px] xl:items-start"
    >
      <div className="space-y-4 xl:col-span-2">
        {error && (
          <p
            role="alert"
            className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
          >
            {error}
          </p>
        )}
        <section className={cn(PANEL_CARD, "space-y-3 p-5")}>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <FileText size={19} aria-hidden="true" />
            </span>
            <p className="min-w-0 truncate text-xl font-extrabold tracking-tight text-foreground">
              {draft.title || "Plano alimentar"}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr_auto]">
            <div className="space-y-1">
              <Label htmlFor="workspace-plan-title">Título do plano</Label>
              <Input
                id="workspace-plan-title"
                value={draft.title}
                onChange={(event) => setDraft({ ...draft, title: event.target.value })}
                required
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="workspace-plan-calories">Calorias diárias</Label>
              <Input
                id="workspace-plan-calories"
                type="number"
                min="0"
                step="any"
                value={displayNumber(draft.daily_calories)}
                onChange={(event) =>
                  setDraft({ ...draft, daily_calories: numeric(event.target.value) })
                }
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="workspace-plan-strategy">Estratégia</Label>
              <Input
                id="workspace-plan-strategy"
                value={draft.strategy_type ?? ""}
                onChange={(event) => setDraft({ ...draft, strategy_type: event.target.value })}
                placeholder="manutenção…"
              />
            </div>
            <div className="flex items-end">
              <button
                type="button"
                onClick={() => setShowDetails((value) => !value)}
                aria-expanded={showDetails}
                className="inline-flex h-10 items-center gap-1 whitespace-nowrap px-1 text-sm font-medium text-primary hover:underline"
              >
                {showDetails ? "Menos detalhes" : "Mais detalhes"}
                <ChevronDown
                  size={15}
                  className={cn("transition-transform", showDetails && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
          {showDetails && (
            <div className="grid gap-3 border-t pt-3 sm:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-1">
                <Label htmlFor="workspace-plan-start">Início</Label>
                <Input
                  id="workspace-plan-start"
                  type="date"
                  value={draft.start_date ?? ""}
                  onChange={(event) => setDraft({ ...draft, start_date: event.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="workspace-plan-end">Fim</Label>
                <Input
                  id="workspace-plan-end"
                  type="date"
                  value={draft.end_date ?? ""}
                  onChange={(event) => setDraft({ ...draft, end_date: event.target.value })}
                />
              </div>
              <div className="hidden lg:block" aria-hidden="true" />
              <div className="space-y-1">
                <Label htmlFor="workspace-plan-protein-target">Meta de proteínas (g/dia)</Label>
                <Input
                  id="workspace-plan-protein-target"
                  type="number"
                  min="0"
                  step="any"
                  value={displayNumber(draft.target_protein_g)}
                  onChange={(event) =>
                    setDraft({ ...draft, target_protein_g: numeric(event.target.value) })
                  }
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="workspace-plan-carbs-target">Meta de carboidratos (g/dia)</Label>
                <Input
                  id="workspace-plan-carbs-target"
                  type="number"
                  min="0"
                  step="any"
                  value={displayNumber(draft.target_carbs_g)}
                  onChange={(event) =>
                    setDraft({ ...draft, target_carbs_g: numeric(event.target.value) })
                  }
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="workspace-plan-fat-target">Meta de gorduras (g/dia)</Label>
                <Input
                  id="workspace-plan-fat-target"
                  type="number"
                  min="0"
                  step="any"
                  value={displayNumber(draft.target_fat_g)}
                  onChange={(event) =>
                    setDraft({ ...draft, target_fat_g: numeric(event.target.value) })
                  }
                />
              </div>
              <div className="space-y-1 sm:col-span-2 lg:col-span-3">
                <Label htmlFor="workspace-plan-notes">Observações</Label>
                <textarea
                  id="workspace-plan-notes"
                  className="min-h-16 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={draft.notes ?? ""}
                  onChange={(event) => setDraft({ ...draft, notes: event.target.value })}
                />
              </div>
            </div>
          )}
        </section>
      </div>

      <div className="min-w-0 space-y-4">
        {energyProfile !== undefined && (
          <details className={cn(PANEL_CARD, "group/plan p-5")}>
            <summary className="flex cursor-pointer list-none items-center gap-3 font-bold text-foreground [&::-webkit-details-marker]:hidden">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fdeee8] text-[#c2603c] dark:bg-[#f2936f]/20 dark:text-[#f7b59a]">
                <Flame size={17} aria-hidden="true" />
              </span>
              Planejamento energético
              <ChevronDown
                size={17}
                className="ml-auto transition-transform group-open/plan:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="pt-4">
              <WorkspaceDietPlanningSection
                profile={energyProfile}
                dailyCalories={draft.daily_calories}
                actual={mainTotals}
                meals={draft.meals}
                onApplyCalories={(kcal) =>
                  setDraft((current) => ({
                    ...current,
                    daily_calories: kcal,
                    get_kcal: energyProfile?.measurementId != null ? kcal : current.get_kcal,
                    measurement_id: energyProfile?.measurementId ?? current.measurement_id,
                  }))
                }
                onApplyMacroTargets={(patch) => setDraft((current) => ({ ...current, ...patch }))}
              />
            </div>
          </details>
        )}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Construção do cardápio
              </p>
              <h2 className="text-lg font-semibold">Refeições e opções</h2>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                setDraft((current) => ({
                  ...current,
                  meals: [...current.meals, blankMeal(current)],
                }))
              }
            >
              <Plus size={15} />
              Nova refeição
            </Button>
          </div>
          {draft.meals.map((meal, index) => {
            const editorMeal = toEditorMeal(meal);
            return (
              <div key={`${scopeKey}:${meal.id ?? "new"}:${index}`} className="relative">
                <MealSection
                  appearance="workspace"
                  headerActions={
                    <>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Subir refeição ${index + 1}`}
                        onClick={() => moveMeal(index, -1)}
                      >
                        <ChevronUp size={16} />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Descer refeição ${index + 1}`}
                        onClick={() => moveMeal(index, 1)}
                      >
                        <ChevronDown size={16} />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Duplicar refeição ${index + 1}`}
                        onClick={() => duplicateMeal(index)}
                      >
                        <Copy size={16} />
                      </Button>
                    </>
                  }
                  meal={editorMeal}
                  idx={index}
                  targetCalories={calorieTargets[index]?.targetCalories}
                  resetKey={`${scopeKey}:${meal.id ?? "new"}:${index}`}
                  storageScope={workspaceId}
                  onUpdate={(updated) => updateMeal(index, updated)}
                  onRemove={() =>
                    setDraft((current) => ({
                      ...current,
                      meals: current.meals
                        .filter((_, mealIndex) => mealIndex !== index)
                        .map((item, mealIndex) => ({ ...item, sort_order: mealIndex })),
                    }))
                  }
                />
              </div>
            );
          })}
        </section>
      </div>

      <div className="contents xl:sticky xl:top-4 xl:block xl:max-h-[calc(100vh-2rem)] xl:space-y-4 xl:overflow-y-auto">
        <section
          aria-labelledby="workspace-plan-summary-title"
          className={cn(PANEL_CARD, "space-y-3 p-5")}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Resumo nutricional
            </p>
            <h2 id="workspace-plan-summary-title" className="text-lg font-semibold">
              Totais das refeições principais
            </h2>
            <p className="text-xs text-muted-foreground">
              Opções e substituições não são somadas ao total diário.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 xl:grid-cols-1">
            {[
              {
                label: "Energia",
                value: mainTotals.cal,
                unit: "kcal",
                target: draft.daily_calories ?? draft.target_calories,
              },
              {
                label: "Proteínas",
                value: mainTotals.prot,
                unit: "g",
                target: draft.target_protein_g,
              },
              {
                label: "Carboidratos",
                value: mainTotals.carbs,
                unit: "g",
                target: draft.target_carbs_g,
              },
              { label: "Gorduras", value: mainTotals.fat, unit: "g", target: draft.target_fat_g },
            ].map((item: { label: string; value: number; unit: string; target?: number }) => {
              const adh = mealAdherence(item.value, item.target);
              const barColor =
                adh.status === "under"
                  ? "bg-primary"
                  : adh.status === "over"
                    ? "bg-[#f2936f]"
                    : "bg-primary";
              return (
                <div key={item.label} className="rounded-2xl bg-[#f6faf7] p-3 dark:bg-white/5">
                  <dt className="text-xs font-medium text-muted-foreground">{item.label}</dt>
                  <dd className="mt-0.5 text-lg font-semibold tabular-nums">
                    {nutritionNumber.format(item.value)}{" "}
                    <span className="text-xs font-normal text-muted-foreground">{item.unit}</span>
                  </dd>
                  {adh.status !== "none" && item.target != null ? (
                    <>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className={`h-full rounded-full ${barColor}`}
                          style={{ width: `${adh.pct}%` }}
                        />
                      </div>
                      <p className="text-[10px] text-muted-foreground">
                        meta {nutritionNumber.format(item.target)} {item.unit} ·{" "}
                        {Math.round(adh.rawPct)}%
                      </p>
                    </>
                  ) : null}
                </div>
              );
            })}
          </dl>
          <div aria-label="Alertas de consistência" className="space-y-2">
            {summary.alerts.map((alert) => (
              <div
                key={alert.id}
                role="status"
                className={`flex gap-2 rounded-md border p-3 text-sm ${alert.type === "danger" ? "border-destructive/40 bg-destructive/5 text-destructive" : alert.type === "warning" ? "border-amber-300 bg-amber-50 text-amber-950" : "border-sky-200 bg-sky-50 text-sky-950"}`}
              >
                <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p>
                  <span className="font-semibold">{alert.category}:</span> {alert.message}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div
          className={cn(
            PANEL_CARD,
            "sticky bottom-0 z-20 flex flex-wrap items-center justify-between gap-2 p-3",
          )}
        >
          <span className="flex items-center gap-1.5 text-xs" aria-live="polite">
            {autosaveState === "saving" && (
              <>
                <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />
                <span className="text-muted-foreground">Salvando...</span>
              </>
            )}
            {autosaveState === "saved" && (
              <>
                <Check className="h-3 w-3 text-green-500" />
                <span className="text-green-600">Salvo às {lastSavedAt}</span>
              </>
            )}
            {autosaveState === "error" && (
              <span className="text-destructive">Falha ao salvar automaticamente</span>
            )}
          </span>
          <Button
            type="submit"
            disabled={saving}
            variant={autosaveState === "saved" ? "outline" : "default"}
          >
            <Save size={16} />
            {saving
              ? "Salvando..."
              : autosaveState === "saved"
                ? "Salvo ✓"
                : "Salvar plano alimentar"}
          </Button>
        </div>
      </div>
    </form>
  );
}
