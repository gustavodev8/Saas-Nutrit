import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft, BookOpen, ChevronDown, ChevronRight, Clock, Flame, Loader2, Pencil, Trash2, Utensils,
} from "lucide-react";
import { LeafLoader } from "@/components/workspace/LeafLoader";
import { PANEL_CARD, PanelPage } from "@/components/workspace/WorkspacePage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useWorkspaceAuth } from "@/contexts/WorkspaceAuthContext";
import { cn } from "@/lib/utils";
import {
  deleteWorkspaceTemplate,
  fetchWorkspaceTemplateById,
  renameWorkspaceTemplate,
  type WorkspaceDietTemplate,
  type WorkspaceDietTemplateMeal,
} from "@/lib/workspaceTemplates";

const STRATEGY_LABELS: Record<string, string> = {
  low_carb: "Low Carb",
  mediterranea: "Mediterrânea",
  hipertrofia: "Hipertrofia",
  emagrecimento: "Emagrecimento",
  ganho_peso: "Ganho de peso",
  vegetariano: "Vegetariano",
  alta_proteina: "Alta proteína",
  maintenance: "Manutenção",
};

function calcMealKcal(meal: WorkspaceDietTemplateMeal): number {
  return (meal.foods ?? []).reduce((sum, f) => {
    return sum + ((f.kcal_per_100g ?? 0) * (f.quantity ?? 0)) / 100;
  }, 0);
}

function MealCard({ meal, defaultOpen }: { meal: WorkspaceDietTemplateMeal; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen ?? false);
  const kcal = calcMealKcal(meal);
  const isSubstitution = meal.is_substitution_of != null;

  return (
    <div className={cn("overflow-hidden rounded-2xl border border-border/80 bg-background dark:border-white/15 dark:bg-[#20332b]", isSubstitution && "border-dashed border-muted-foreground/40")}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-16 w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className={cn("shrink-0 rounded-full p-2", isSubstitution ? "bg-muted" : "bg-[#e3f1e8] dark:bg-emerald-400/15")}>
            <Utensils size={14} className={isSubstitution ? "text-muted-foreground" : "text-primary"} />
          </div>
          <div className="min-w-0">
            <p className="break-words text-sm font-medium text-foreground">
              {isSubstitution ? (
                <span className="text-muted-foreground">↳ Substituição: </span>
              ) : null}
              {meal.meal_name}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              {meal.time_suggestion && (
                <span className="flex items-center gap-1">
                  <Clock size={11} /> {meal.time_suggestion}
                </span>
              )}
              {kcal > 0 && (
                <span className="flex items-center gap-1">
                  <Flame size={11} /> {Math.round(kcal)} kcal
                </span>
              )}
              <span>{(meal.foods ?? []).length} alimento{(meal.foods ?? []).length !== 1 ? "s" : ""}</span>
            </div>
          </div>
        </div>
        {open ? <ChevronDown size={16} className="shrink-0 text-muted-foreground" /> : <ChevronRight size={16} className="shrink-0 text-muted-foreground" />}
      </button>

      {open && (
        <div className="overflow-x-auto border-t border-border">
          <table className="w-full min-w-[360px] text-sm">
            <thead>
              <tr className="bg-muted/40">
                <th className="text-left px-4 py-2 text-xs font-medium text-muted-foreground">Alimento</th>
                <th className="text-right px-4 py-2 text-xs font-medium text-muted-foreground">Qtd</th>
                <th className="text-right px-4 py-2 text-xs font-medium text-muted-foreground">Kcal</th>
                <th className="text-right px-4 py-2 text-xs font-medium text-muted-foreground hidden sm:table-cell">P</th>
                <th className="text-right px-4 py-2 text-xs font-medium text-muted-foreground hidden sm:table-cell">C</th>
                <th className="text-right px-4 py-2 text-xs font-medium text-muted-foreground hidden sm:table-cell">G</th>
              </tr>
            </thead>
            <tbody>
              {(meal.foods ?? []).map((food) => {
                const kcalFood = ((food.kcal_per_100g ?? 0) * (food.quantity ?? 0)) / 100;
                const pFood = ((food.protein_per_100g ?? 0) * (food.quantity ?? 0)) / 100;
                const cFood = ((food.carbs_per_100g ?? 0) * (food.quantity ?? 0)) / 100;
                const fFood = ((food.fat_per_100g ?? 0) * (food.quantity ?? 0)) / 100;
                return (
                  <tr key={food.id} className="border-t border-border hover:bg-muted/20">
                    <td className="max-w-48 break-words px-4 py-2.5 text-foreground">{food.food_name}</td>
                    <td className="px-4 py-2.5 text-right text-muted-foreground whitespace-nowrap">
                      {food.quantity} {food.unit}
                    </td>
                    <td className="px-4 py-2.5 text-right font-medium">{Math.round(kcalFood)}</td>
                    <td className="px-4 py-2.5 text-right text-muted-foreground hidden sm:table-cell">{pFood.toFixed(1)}g</td>
                    <td className="px-4 py-2.5 text-right text-muted-foreground hidden sm:table-cell">{cFood.toFixed(1)}g</td>
                    <td className="px-4 py-2.5 text-right text-muted-foreground hidden sm:table-cell">{fFood.toFixed(1)}g</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t bg-muted/30">
                <td className="px-4 py-2 text-xs font-medium text-muted-foreground" colSpan={2}>Subtotal</td>
                <td className="px-4 py-2 text-right text-xs font-semibold">{Math.round(kcal)}</td>
                <td colSpan={3} className="hidden sm:table-cell" />
              </tr>
            </tfoot>
          </table>
          {meal.notes && (
            <p className="px-4 py-2 text-xs text-muted-foreground italic border-t">{meal.notes}</p>
          )}
        </div>
      )}
    </div>
  );
}

export function WorkspaceModeloDetailPage() {
  const { templateId: id } = useParams<{ templateId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { membership } = useWorkspaceAuth();
  const [template, setTemplate] = useState<WorkspaceDietTemplate | null>(null);
  const [loading, setLoading] = useState(true);
  const [renaming, setRenaming] = useState(false);
  const [renameValue, setRenameValue] = useState("");
  const [renameSaving, setRenameSaving] = useState(false);
  const [renameError, setRenameError] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Optional: patientId for "Usar modelo" flow
  const patientId = searchParams.get("patientId");

  useEffect(() => {
    if (!id) return;
    fetchWorkspaceTemplateById(Number(id)).then((data) => {
      setTemplate(data);
      setLoading(false);
    });
  }, [id]);

  function handleUsarModelo() {
    if (!template) return;
    if (patientId) {
      navigate(`/workspace/patients/${patientId}?tab=planos&templateId=${template.id}`);
    } else {
      navigate(`/workspace/patients?selectFor=template&templateId=${template.id}`);
    }
  }

  // Apenas modelos próprios do workspace (workspace_id preenchido) podem ser renomeados/excluídos.
  const isOwnTemplate = Boolean(template?.workspace_id);

  function startRename() {
    if (!template) return;
    setRenameValue(template.name);
    setRenameError("");
    setRenaming(true);
  }

  function cancelRename() {
    setRenaming(false);
    setRenameError("");
  }

  async function handleRenameSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!template || !membership) return;
    const trimmed = renameValue.trim();
    if (!trimmed) {
      setRenameError("Informe um nome para o modelo.");
      return;
    }
    setRenameSaving(true);
    setRenameError("");
    try {
      await renameWorkspaceTemplate(membership.workspaceId, template.id, trimmed);
      setTemplate({ ...template, name: trimmed });
      setRenaming(false);
    } catch (err: unknown) {
      setRenameError(err instanceof Error ? err.message : "Não foi possível renomear o modelo.");
    } finally {
      setRenameSaving(false);
    }
  }

  async function handleDelete() {
    if (!template || !membership) return;
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteWorkspaceTemplate(membership.workspaceId, template.id);
      navigate("/workspace/modelos");
    } catch (err: unknown) {
      setDeleteError(err instanceof Error ? err.message : "Não foi possível excluir o modelo.");
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <LeafLoader size="lg" label="Carregando modelo…" />
      </div>
    );
  }

  if (!template) {
    return (
      <div className="mx-auto flex min-h-[50vh] w-full max-w-7xl flex-col items-start justify-center gap-4 px-4 py-10 sm:px-6 lg:px-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e3f1e8] text-primary dark:bg-emerald-400/15 dark:text-emerald-200"><BookOpen size={21} aria-hidden="true" /></span>
        <div className="max-w-lg">
          <h1 className="text-lg font-semibold text-foreground">Modelo não encontrado</h1>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">Este modelo não está disponível. Consulte a lista para escolher outro protocolo.</p>
        </div>
        <Button asChild variant="outline"><Link to="/workspace/modelos">Voltar aos modelos</Link></Button>
      </div>
    );
  }

  const mainMeals = (template.meals ?? []).filter((m) => m.is_substitution_of == null);
  const substitutions = (template.meals ?? []).filter((m) => m.is_substitution_of != null);

  return (
    <PanelPage>
      {/* Breadcrumb */}
      <div className="mb-5 flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
        <Link to="/workspace/modelos" className="hover:text-foreground flex items-center gap-1">
          <ArrowLeft size={14} /> Modelos
        </Link>
        <span>/</span>
        <span className="min-w-0 truncate font-medium text-foreground" title={template.name}>{template.name}</span>
      </div>

      {/* Header */}
      <div className={`${PANEL_CARD} mb-6 p-5 sm:p-6 motion-safe:animate-panel-rise`}>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex-1 min-w-0">
            {renaming ? (
              <form onSubmit={(e) => void handleRenameSubmit(e)} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <Input
                  value={renameValue}
                  onChange={(e) => setRenameValue(e.target.value)}
                  aria-label="Novo nome do modelo"
                  autoFocus
                  disabled={renameSaving}
                  className="max-w-md text-lg font-semibold"
                />
                <div className="flex items-center gap-2">
                  <Button type="submit" size="sm" disabled={renameSaving}>
                    {renameSaving && <Loader2 size={14} className="animate-spin" aria-hidden="true" />}
                    {renameSaving ? "Salvando…" : "Salvar"}
                  </Button>
                  <Button type="button" size="sm" variant="ghost" onClick={cancelRename} disabled={renameSaving}>
                    Cancelar
                  </Button>
                </div>
              </form>
            ) : (
              <h1 className="break-words text-2xl font-extrabold sm:text-3xl text-foreground">{template.name}</h1>
            )}
            {renameError && (
              <p role="alert" className="mt-2 text-sm text-destructive">{renameError}</p>
            )}
            {template.description && (
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{template.description}</p>
            )}
            <div className="flex flex-wrap items-center gap-3 mt-3">
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold",
                  isOwnTemplate ? "bg-[#e3f1e8] text-primary dark:bg-emerald-400/15 dark:text-emerald-200" : "bg-muted text-muted-foreground",
                )}
              >
                {isOwnTemplate ? "Seu modelo" : "Modelo do sistema"}
              </span>
              {template.strategy && (
                <span className="rounded-full bg-[#e3f1e8] px-3 py-1 text-xs font-semibold text-primary dark:bg-emerald-400/15 dark:text-emerald-200">
                  {STRATEGY_LABELS[template.strategy] ?? template.strategy}
                </span>
              )}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {isOwnTemplate && !renaming && (
              <>
                <Button type="button" variant="outline" size="sm" onClick={startRename}>
                  <Pencil size={14} aria-hidden="true" />
                  Renomear
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="text-destructive hover:text-destructive"
                  onClick={() => { setDeleteError(""); setDeleteOpen(true); }}
                >
                  <Trash2 size={14} aria-hidden="true" />
                  Excluir modelo
                </Button>
              </>
            )}
            <Button
              onClick={handleUsarModelo}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Usar modelo
            </Button>
          </div>
        </div>

        {/* Totais */}
        {(template.total_kcal || template.protein_g || template.carbs_g || template.fat_g) && (
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border/60 pt-5 dark:border-white/10 sm:grid-cols-4">
            {[
              { label: "Kcal", value: Math.round(template.total_kcal ?? 0), unit: "" },
              { label: "Proteína", value: Math.round(template.protein_g ?? 0), unit: "g" },
              { label: "Carboidratos", value: Math.round(template.carbs_g ?? 0), unit: "g" },
              { label: "Gorduras", value: Math.round(template.fat_g ?? 0), unit: "g" },
            ].map(({ label, value, unit }) => (
              <div key={label} className="min-w-0 rounded-2xl bg-[#f6faf7] p-3 dark:bg-white/5">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="text-xl font-extrabold">
                  {value}
                  {unit && <span className="text-sm font-normal text-muted-foreground">{unit}</span>}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Refeições */}
      <div className="mb-2 max-w-5xl">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          Refeições — {mainMeals.length} cadastradas
        </h2>
        <div className="flex flex-col gap-3">
          {mainMeals.map((meal, i) => (
            <MealCard key={meal.id} meal={meal} defaultOpen={i === 0} />
          ))}
          {mainMeals.length === 0 && (
            <p className={`${PANEL_CARD} p-8 text-center text-sm text-muted-foreground`}>Este modelo ainda não tem refeições cadastradas.</p>
          )}
        </div>
      </div>

      {substitutions.length > 0 && (
        <div className="mt-6 max-w-5xl">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
            Substituições — {substitutions.length}
          </h2>
          <div className="flex flex-col gap-3">
            {substitutions.map((meal) => (
              <MealCard key={meal.id} meal={meal} defaultOpen={false} />
            ))}
          </div>
        </div>
      )}

      {isOwnTemplate && (
        <AlertDialog
          open={deleteOpen}
          onOpenChange={(open) => { if (!open && !deleting) setDeleteOpen(false); }}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Excluir modelo?</AlertDialogTitle>
              <AlertDialogDescription>
                O modelo <strong>{template.name}</strong> será removido do workspace. Essa ação não pode ser desfeita.
              </AlertDialogDescription>
              {deleteError && (
                <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
                  {deleteError}
                </p>
              )}
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={deleting}>Cancelar</AlertDialogCancel>
              <Button
                type="button"
                variant="destructive"
                disabled={deleting}
                onClick={() => void handleDelete()}
              >
                {deleting ? <Loader2 size={14} className="animate-spin" aria-hidden="true" /> : <Trash2 size={14} aria-hidden="true" />}
                {deleting ? "Excluindo…" : "Excluir modelo"}
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </PanelPage>
  );
}
