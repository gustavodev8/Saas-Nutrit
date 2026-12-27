import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  Activity, ArrowLeft, BookOpen, CalendarDays, ClipboardList, Copy, Dumbbell,
  FileDown, FileText, FlaskConical, LayoutDashboard, Loader2, Mail, MapPin, Pencil, Phone, Pill, Save, Trash2, User, UserRound, Users, Utensils,
} from "lucide-react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LeafLoader } from "@/components/workspace/LeafLoader";
import { WorkspaceUseTemplateDialog } from "@/components/workspace/WorkspaceUseTemplateDialog";
import { useWorkspaceAuth } from "@/contexts/WorkspaceAuthContext";
import { isWorkspaceExamsEnabled } from "@/lib/workspaceExams";
import { isWorkspacePrescriptionsEnabled } from "@/lib/workspacePrescriptions";
import { isWorkspaceReportsEnabled } from "@/lib/workspaceReports";
import { workspaceSupabase } from "@/lib/workspaceSupabase";
import { getWorkspaceSignatureUrl } from "@/lib/workspaceSettings";
import {
  fetchWorkspacePatient,
  fetchWorkspacePatients,
  updateWorkspacePatient,
  type WorkspacePatient,
  type WorkspacePatientInput,
} from "@/lib/workspacePatients";
import {
  duplicateMealPlanTitle,
  duplicateWorkspaceMealPlan,
  deleteWorkspaceMealPlan,
  fetchWorkspaceMealPlans,
  isWorkspaceMealPlansEnabled,
  type WorkspaceMealPlan,
} from "@/lib/workspaceMealPlans";
import { cn } from "@/lib/utils";

// --- Types -------------------------------------------------------------------

type TabKey = "central" | "perfil" | "anamnese" | "medidas" | "consultas" | "recordatorio" | "planos" | "treinos" | "exames" | "relatorio" | "prescricao";

interface TabDef {
  key: TabKey;
  label: string;
  icon: ReactNode;
}

// --- Constants ---------------------------------------------------------------

// As abas do prontuário são módulos pesados (gráficos, formulários, geradores de
// PDF). Importados estaticamente, entravam todos no mesmo chunk da página e eram
// baixados junto com ela. Com `lazy`, cada aba vira um chunk próprio, baixado
// somente quando a aba é aberta. Todos exportam por nome, então o `default` do
// chunk precisa ser mapeado explicitamente.
const PatientAnthropometryTab = lazy(() =>
  import("@/components/admin/patient/PatientAnthropometryTab").then((m) => ({ default: m.PatientAnthropometryTab })));
const WorkspaceAnamnesisForm = lazy(() =>
  import("@/components/workspace/WorkspaceAnamnesisForm").then((m) => ({ default: m.WorkspaceAnamnesisForm })));
const WorkspaceConsultasTab = lazy(() =>
  import("@/components/workspace/WorkspaceConsultasTab").then((m) => ({ default: m.WorkspaceConsultasTab })));
const WorkspaceExamesTab = lazy(() =>
  import("@/components/workspace/WorkspaceExamesTab").then((m) => ({ default: m.WorkspaceExamesTab })));
const WorkspaceMeasurementCharts = lazy(() =>
  import("@/components/workspace/WorkspaceMeasurementCharts").then((m) => ({ default: m.WorkspaceMeasurementCharts })));
const WorkspacePrescriptionTab = lazy(() =>
  import("@/components/workspace/WorkspacePrescriptionTab").then((m) => ({ default: m.WorkspacePrescriptionTab })));
const WorkspaceRecordatorioTab = lazy(() =>
  import("@/components/workspace/WorkspaceRecordatorioTab").then((m) => ({ default: m.WorkspaceRecordatorioTab })));
const WorkspaceReportsTab = lazy(() =>
  import("@/components/workspace/WorkspaceReportsTab").then((m) => ({ default: m.WorkspaceReportsTab })));
const WorkspaceTrainingTab = lazy(() =>
  import("@/components/workspace/WorkspaceTrainingTab").then((m) => ({ default: m.WorkspaceTrainingTab })));

const BASE_TABS: TabDef[] = [
  { key: "central",      label: "Central",      icon: <LayoutDashboard size={15} aria-hidden="true" /> },
  { key: "perfil",       label: "Perfil",       icon: <User             size={15} aria-hidden="true" /> },
  { key: "anamnese",     label: "Anamnese",     icon: <ClipboardList    size={15} aria-hidden="true" /> },
  { key: "medidas",      label: "Medidas",      icon: <Activity         size={15} aria-hidden="true" /> },
  { key: "consultas",    label: "Consultas",    icon: <CalendarDays     size={15} aria-hidden="true" /> },
  { key: "recordatorio", label: "R24h",         icon: <Utensils         size={15} aria-hidden="true" /> },
  { key: "planos",       label: "Planos",       icon: <BookOpen         size={15} aria-hidden="true" /> },
  { key: "treinos",      label: "Treinos",      icon: <Dumbbell         size={15} aria-hidden="true" /> },
];

const EXAMES_TAB: TabDef = { key: "exames", label: "Exames", icon: <FlaskConical size={15} aria-hidden="true" /> };

const RELATORIO_TAB: TabDef = { key: "relatorio", label: "Relatório", icon: <FileText size={15} aria-hidden="true" /> };

const PRESCRICAO_TAB: TabDef = { key: "prescricao", label: "Prescrição", icon: <Pill size={15} aria-hidden="true" /> };

const DEFAULT_TAB: TabKey = "central";

const emptyForm: WorkspacePatientInput = {
  name: "", email: "", phone: "", birth_date: "", gender: "", occupation: "", city: "",
};

// --- Helpers -----------------------------------------------------------------

function toInput(patient: WorkspacePatient): WorkspacePatientInput {
  return {
    name: patient.name,
    email: patient.email ?? "",
    phone: patient.phone ?? "",
    birth_date: patient.birth_date ?? "",
    gender: patient.gender ?? "",
    occupation: patient.occupation ?? "",
    city: patient.city ?? "",
  };
}

function formatDate(value: string | null): string {
  if (!value) return "Não informado";
  const date = new Date(value.length === 10 ? `${value}T12:00:00` : value);
  return Number.isNaN(date.getTime()) ? "Não informado" : date.toLocaleDateString("pt-BR");
}

function calcAge(birth: string | null): number | null {
  if (!birth) return null;
  const today = new Date();
  const d = new Date(`${birth}T12:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  let age = today.getFullYear() - d.getFullYear();
  const m = today.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < d.getDate())) age--;
  return age;
}

function initials(name: string): string {
  return name.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase();
}

// --- Component ---------------------------------------------------------------

export default function WorkspacePatientDetailPage() {
  const { authReady, membershipReady, isAuthenticated, authUserId, membership, userEmail } = useWorkspaceAuth();
  const TABS = useMemo<TabDef[]>(
    () => [
      ...BASE_TABS,
      ...(isWorkspaceExamsEnabled() ? [EXAMES_TAB] : []),
      ...(isWorkspaceReportsEnabled() ? [RELATORIO_TAB] : []),
      ...(isWorkspacePrescriptionsEnabled() ? [PRESCRICAO_TAB] : []),
    ],
    [],
  );
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const workspaceId = membership?.workspaceId ?? null;
  const workspaceReady = authReady && membershipReady && isAuthenticated && Boolean(authUserId && workspaceId);
  const accessResolving = !authReady || !membershipReady;
  const patientId = useMemo(() => {
    if (!id || !/^\d+$/.test(id)) return null;
    const parsed = Number(id);
    return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
  }, [id]);

  const rawTab = searchParams.get("tab");
  const activeTab: TabKey = TABS.some((t) => t.key === rawTab) ? (rawTab as TabKey) : DEFAULT_TAB;
  const templateId = searchParams.get("templateId");

  // Tab bar: horizontal scroll with fade hints instead of a native scrollbar.
  const tabScrollRef = useRef<HTMLDivElement>(null);
  const [tabFades, setTabFades] = useState({ left: false, right: false });
  const updateTabFades = useCallback(() => {
    const el = tabScrollRef.current;
    if (!el) return;
    setTabFades({
      left: el.scrollLeft > 4,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  }, []);
  useEffect(() => {
    updateTabFades();
    window.addEventListener("resize", updateTabFades);
    return () => window.removeEventListener("resize", updateTabFades);
  }, [updateTabFades, TABS.length]);

  const setTab = (key: TabKey) => {
    setSearchParams((prev) => { prev.set("tab", key); return prev; }, { replace: true });
  };

  const [snapshot, setSnapshot] = useState<{ scope: string | null; patient: WorkspacePatient | null }>({ scope: null, patient: null });
  const [form, setForm] = useState<WorkspacePatientInput>(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [useTemplateOpen, setUseTemplateOpen] = useState(false);
  const [error, setError] = useState("");
  const [workspaceNameSnapshot, setWorkspaceNameSnapshot] = useState<{ workspaceId: string | null; name: string | null; displayName: string | null; crn: string | null; signatureUrl: string | null }>({ workspaceId: null, name: null, displayName: null, crn: null, signatureUrl: null });
  const [mealPlanSnapshot, setMealPlanSnapshot] = useState<{
    scope: string | null;
    status: "loading" | "loaded" | "error";
    plans: WorkspaceMealPlan[];
    error: string;
  }>({ scope: null, status: "loading", plans: [], error: "" });
  const [mealPlanReloadKey, setMealPlanReloadKey] = useState(0);
  const [duplicatingMealPlanId, setDuplicatingMealPlanId] = useState<number | null>(null);
  const [deletingMealPlanId, setDeletingMealPlanId] = useState<number | null>(null);
  const [mealPlanToDelete, setMealPlanToDelete] = useState<WorkspaceMealPlan | null>(null);
  const [mealPlanActionError, setMealPlanActionError] = useState("");

  // "Copiar de outro paciente" panel state (planos alimentares)
  const [copyPanelOpen, setCopyPanelOpen] = useState(false);
  const [copyPatients, setCopyPatients] = useState<WorkspacePatient[]>([]);
  const [loadingCopyPatients, setLoadingCopyPatients] = useState(false);
  const [copyPatientsError, setCopyPatientsError] = useState("");
  const [sourcePatientId, setSourcePatientId] = useState("");
  const [sourceMealPlans, setSourceMealPlans] = useState<WorkspaceMealPlan[]>([]);
  const [loadingSourceMealPlans, setLoadingSourceMealPlans] = useState(false);
  const [sourceMealPlanId, setSourceMealPlanId] = useState("");
  const [copyingMealPlan, setCopyingMealPlan] = useState(false);
  const [copyMealPlanError, setCopyMealPlanError] = useState("");
  const sourceMealPlansReqRef = useRef(0);

  const requestRef = useRef(0);
  const saveRequestRef = useRef(0);
  const scopeRef = useRef<string | null>(null);
  const scope = workspaceReady && authUserId && workspaceId && patientId
    ? `${authUserId}:${workspaceId}:${patientId}`
    : null;
  scopeRef.current = scope;
  const patient = snapshot.scope === scope ? snapshot.patient : null;
  const [anamnesisOpenedFor, setAnamnesisOpenedFor] = useState<number | null>(null);
  useEffect(() => {
    if (activeTab === "anamnese" && patient) setAnamnesisOpenedFor(patient.id);
  }, [activeTab, patient]);
  const patientWorkspaceId = patient?.workspace_id ?? null;
  const workspaceName = workspaceNameSnapshot.workspaceId === workspaceId ? workspaceNameSnapshot.name : null;
  const workspaceProfileReady = workspaceNameSnapshot.workspaceId === workspaceId;
  // Identidade do profissional para os PDFs (assinatura/cabeçalho): prefere o nome do
  // profissional (display_name) e cai para o nome do workspace/clínica, depois o e-mail.
  const professionalName = (workspaceProfileReady ? workspaceNameSnapshot.displayName : null)
    ?? workspaceName
    ?? userEmail;
  const professionalCrn = workspaceProfileReady ? workspaceNameSnapshot.crn : null;
  const professionalSignatureUrl = workspaceProfileReady ? workspaceNameSnapshot.signatureUrl : null;
  const mealPlansEnabled = isWorkspaceMealPlansEnabled();
  const visibleMealPlanSnapshot = mealPlanSnapshot.scope === scope ? mealPlanSnapshot : null;

  const loadPatient = useCallback(async () => {
    const requestId = ++requestRef.current;
    saveRequestRef.current += 1;
    setSnapshot({ scope, patient: null });
    setForm(emptyForm);
    setSaving(false);
    setError("");
    if (!authReady || !membershipReady) { setLoading(true); return; }
    if (!isAuthenticated || !authUserId || !workspaceId || patientId == null || !scope) {
      setLoading(false);
      setError("Paciente inválido ou acesso workspace indisponível.");
      return;
    }
    setLoading(true);
    try {
      const loaded = await fetchWorkspacePatient(workspaceId, patientId);
      if (requestId === requestRef.current) { setSnapshot({ scope, patient: loaded }); setForm(toInput(loaded)); }
    } catch {
      if (requestId === requestRef.current) setError("Paciente não encontrado neste workspace.");
    } finally {
      if (requestId === requestRef.current) setLoading(false);
    }
  }, [authReady, authUserId, isAuthenticated, membershipReady, patientId, scope, workspaceId]);

  useEffect(() => { void loadPatient(); }, [loadPatient]);

  useEffect(() => {
    if (!mealPlansEnabled) { setMealPlanSnapshot({ scope: null, status: "loaded", plans: [], error: "" }); return; }
    if (!workspaceReady || !authUserId || !workspaceId || patientId == null || !scope || patientWorkspaceId !== workspaceId) {
      setMealPlanSnapshot({ scope: null, status: "loading", plans: [], error: "" }); return;
    }
    let active = true;
    setMealPlanSnapshot({ scope, status: "loading", plans: [], error: "" });
    void fetchWorkspaceMealPlans(workspaceId, patientId)
      .then((plans) => { if (active) setMealPlanSnapshot({ scope, status: "loaded", plans, error: "" }); })
      .catch(() => { if (active) setMealPlanSnapshot({ scope, status: "error", plans: [], error: "Não foi possível carregar os planos alimentares." }); });
    return () => { active = false; };
  }, [authUserId, mealPlanReloadKey, mealPlansEnabled, patientId, patientWorkspaceId, scope, workspaceId, workspaceReady]);

  const reloadMealPlans = () => setMealPlanReloadKey((k) => k + 1);

  const resetCopyMealPlanSelection = () => {
    sourceMealPlansReqRef.current += 1;
    setSourcePatientId(""); setSourceMealPlans([]); setSourceMealPlanId("");
    setLoadingSourceMealPlans(false); setCopyMealPlanError("");
  };

  const closeCopyPanel = () => { setCopyPanelOpen(false); resetCopyMealPlanSelection(); };

  const openCopyPanel = async () => {
    if (!workspaceId || !patient) return;
    setCopyPanelOpen(true); setCopyPatientsError("");
    setLoadingCopyPatients(true);
    try {
      const all = await fetchWorkspacePatients(workspaceId);
      // Exclui o paciente atual: não faz sentido copiar o plano dele para ele mesmo
      setCopyPatients(all.filter((p) => p.id !== patient.id));
    } catch (e) {
      setCopyPatientsError(e instanceof Error ? e.message : "Erro ao carregar pacientes.");
    } finally { setLoadingCopyPatients(false); }
  };

  const handleSourcePatientChange = async (value: string) => {
    resetCopyMealPlanSelection();
    setSourcePatientId(value);
    if (!value || !workspaceId) return;
    const reqId = sourceMealPlansReqRef.current;
    setLoadingSourceMealPlans(true);
    try {
      const data = await fetchWorkspaceMealPlans(workspaceId, Number(value));
      if (sourceMealPlansReqRef.current === reqId) setSourceMealPlans(data);
    } catch (e) {
      if (sourceMealPlansReqRef.current === reqId)
        setCopyMealPlanError(e instanceof Error ? e.message : "Erro ao carregar planos do paciente.");
    } finally {
      if (sourceMealPlansReqRef.current === reqId) setLoadingSourceMealPlans(false);
    }
  };

  const handleCopyFromPatient = async () => {
    if (!workspaceId || !patient || !sourcePatientId) return;
    const sourcePlan = sourceMealPlans.find((p) => String(p.id) === sourceMealPlanId);
    if (!sourcePlan || sourcePlan.id == null) return;
    const existingTitles = (visibleMealPlanSnapshot?.plans ?? []).map((p) => p.title);
    const newTitle = duplicateMealPlanTitle(sourcePlan.title || "Plano alimentar", existingTitles);
    setCopyingMealPlan(true); setCopyMealPlanError("");
    try {
      await duplicateWorkspaceMealPlan(workspaceId, sourcePlan.id, Number(sourcePatientId), patient.id, newTitle);
      reloadMealPlans();
      closeCopyPanel();
    } catch (e) {
      setCopyMealPlanError(e instanceof Error ? e.message : "Não foi possível copiar o plano.");
    } finally { setCopyingMealPlan(false); }
  };

  const handleDuplicateMealPlan = async (plan: WorkspaceMealPlan) => {
    if (!workspaceId || !patient || plan.id == null) return;
    const planId = plan.id;
    const existingTitles = (visibleMealPlanSnapshot?.plans ?? []).map((p) => p.title);
    const newTitle = duplicateMealPlanTitle(plan.title || "Plano alimentar", existingTitles);
    setDuplicatingMealPlanId(planId); setMealPlanActionError("");
    try {
      await duplicateWorkspaceMealPlan(workspaceId, planId, patient.id, patient.id, newTitle);
      reloadMealPlans();
    } catch (e) {
      setMealPlanActionError(e instanceof Error ? e.message : "Não foi possível duplicar o plano.");
    } finally { setDuplicatingMealPlanId(null); }
  };

  const handleDeleteMealPlan = async () => {
    if (!workspaceId || !patient || !mealPlanToDelete?.id) return;
    const planId = mealPlanToDelete.id;
    setDeletingMealPlanId(planId);
    setMealPlanActionError("");
    try {
      await deleteWorkspaceMealPlan(workspaceId, patient.id, planId);
      setMealPlanToDelete(null);
      reloadMealPlans();
    } catch (e) {
      setMealPlanActionError(e instanceof Error ? e.message : "Não foi possível excluir o plano.");
    } finally {
      setDeletingMealPlanId(null);
    }
  };

  useEffect(() => {
    let active = true;
    if (!workspaceReady || !workspaceId) { setWorkspaceNameSnapshot({ workspaceId: null, name: null, displayName: null, crn: null, signatureUrl: null }); return () => { active = false; }; }
    setWorkspaceNameSnapshot({ workspaceId, name: null, displayName: null, crn: null, signatureUrl: null });
    void (async () => {
      try {
        const { data } = await workspaceSupabase.from("workspaces").select("name, display_name, crn, signature_path").eq("id", workspaceId).maybeSingle();
        if (!active) return;
        setWorkspaceNameSnapshot({ workspaceId, name: data?.name ?? null, displayName: data?.display_name ?? null, crn: data?.crn ?? null, signatureUrl: null });
        const sigPath = (data as { signature_path?: string | null } | null)?.signature_path ?? null;
        if (sigPath) {
          const url = await getWorkspaceSignatureUrl(sigPath).catch(() => null);
          if (active && url) setWorkspaceNameSnapshot((prev) => prev.workspaceId === workspaceId ? { ...prev, signatureUrl: url } : prev);
        }
      } catch {
        if (active) setWorkspaceNameSnapshot({ workspaceId, name: null, displayName: null, crn: null, signatureUrl: null });
      }
    })();
    return () => { active = false; };
  }, [authUserId, workspaceId, workspaceReady]);

  const updateField = (field: keyof WorkspacePatientInput, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!patient || !workspaceId || patient.workspace_id !== workspaceId) return;
    const saveRequestId = ++saveRequestRef.current;
    const saveScope = scope;
    setSaving(true);
    setError("");
    try {
      const updated = await updateWorkspacePatient(workspaceId, patient.id, form);
      if (saveRequestId !== saveRequestRef.current || scopeRef.current !== saveScope) return;
      setSnapshot({ scope, patient: updated });
      setForm(toInput(updated));
    } catch (saveError) {
      if (saveRequestId !== saveRequestRef.current || scopeRef.current !== saveScope) return;
      setError(saveError instanceof Error ? saveError.message : "Não foi possível salvar o paciente.");
    } finally {
      if (saveRequestId === saveRequestRef.current && scopeRef.current === saveScope) setSaving(false);
    }
  };

  const age = patient ? calcAge(patient.birth_date) : null;

  return (
    <main className="px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-7xl space-y-0 motion-safe:animate-panel-rise">

        {/* Loading / Error states */}
        {(accessResolving || loading) && (
          <div className="rounded-3xl border border-border/80 bg-background shadow-sm dark:border-white/15 dark:bg-[#20332b] p-8">
            <LeafLoader label={accessResolving ? "Validando acesso ao workspace..." : "Carregando prontuário..."} />
          </div>
        )}
        {!accessResolving && !loading && error && (
          <p role="alert" className="rounded-2xl border border-destructive/30 bg-background p-4 dark:border-red-400/40 dark:bg-red-400/10 text-sm text-destructive">{error}</p>
        )}

        {!accessResolving && !loading && patient && (
          <>
            {/* Patient header */}
            <header className="rounded-3xl border border-border/80 bg-background shadow-sm dark:border-white/15 dark:bg-[#20332b] mb-4 p-5 sm:p-6">
              <nav className="mb-3 flex items-center gap-1 text-xs text-muted-foreground">
                <Link to="/workspace/patients" className="hover:text-foreground">Pacientes</Link>
                <span>›</span>
                <span className="text-foreground">{patient.name}</span>
                <span>›</span>
                <span>{TABS.find((tab) => tab.key === activeTab)?.label}</span>
              </nav>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e3f1e8] text-primary font-semibold text-lg select-none dark:bg-emerald-400/15 dark:text-emerald-200">
                  {initials(patient.name)}
                </div>
                <div className="min-w-0">
                  <h1 className="text-2xl font-extrabold tracking-tight truncate sm:text-3xl">{patient.name}</h1>
                  <p className="text-sm text-muted-foreground">
                    {patient.city && <span>{patient.city}</span>}
                    {patient.city && age !== null && <span> · </span>}
                    {age !== null && <span>{age} anos</span>}
                    {!patient.city && age === null && <span>Sem dados de localização/idade</span>}
                  </p>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link to="/workspace/patients">
                      <ArrowLeft size={14} aria-hidden="true" />Voltar
                    </Link>
                  </Button>
                </div>
              </div>
            </header>

            {/* Tab bar */}
            <div className="relative border-b border-border/80 dark:border-white/15">
              <div
                className={cn(
                  "pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background to-transparent transition-opacity duration-200",
                  tabFades.left ? "opacity-100" : "opacity-0",
                )}
                aria-hidden="true"
              />
              <div
                className={cn(
                  "pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background to-transparent transition-opacity duration-200",
                  tabFades.right ? "opacity-100" : "opacity-0",
                )}
                aria-hidden="true"
              />
              <div
                ref={tabScrollRef}
                onScroll={updateTabFades}
                role="tablist"
                aria-label="Seções do paciente"
                className="flex gap-1 overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {TABS.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setTab(tab.key)}
                    className={cn(
                      "relative flex shrink-0 items-center gap-1.5 rounded-t-lg px-3.5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166b50]/40",
                      activeTab === tab.key
                        ? "text-[#166b50] dark:text-emerald-200"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                    )}
                    aria-selected={activeTab === tab.key}
                    data-tour={`tab-${tab.key}`}
                    id={`patient-tab-${tab.key}`}
                    aria-controls="patient-tabpanel"
                    role="tab"
                  >
                    {tab.icon}{tab.label}
                    <span
                      className={cn(
                        "pointer-events-none absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-[#166b50] dark:bg-emerald-300 transition-opacity duration-200",
                        activeTab === tab.key ? "opacity-100" : "opacity-0",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Tab content */}
            <div
              role="tabpanel"
              id="patient-tabpanel"
              aria-labelledby={`patient-tab-${activeTab}`}
              tabIndex={0}
              className="pt-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
            >

              {/* Abas carregadas sob demanda: o Suspense cobre todo o corpo das
                  abas para que a troca de aba mostre o LeafLoader enquanto o
                  chunk da aba é baixado. */}
              <Suspense
                fallback={
                  <div className="rounded-3xl border border-border/80 bg-background shadow-sm dark:border-white/15 dark:bg-[#20332b] p-8">
                    <LeafLoader label="Carregando aba do prontuário..." />
                  </div>
                }
              >
              {/* ── Central ── */}
              {activeTab === "central" && (
                <div className="space-y-6">
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <article className="rounded-2xl border border-border/80 bg-background p-4 dark:border-white/15 dark:bg-[#20332b]">
                      <Mail className="mb-3 text-primary" size={18} aria-hidden="true" />
                      <p className="text-xs text-muted-foreground">E-mail</p>
                      <p className="mt-1 truncate text-sm font-medium">{patient.email || "Não informado"}</p>
                    </article>
                    <article className="rounded-2xl border border-border/80 bg-background p-4 dark:border-white/15 dark:bg-[#20332b]">
                      <Phone className="mb-3 text-primary" size={18} aria-hidden="true" />
                      <p className="text-xs text-muted-foreground">Telefone</p>
                      <p className="mt-1 text-sm font-medium">{patient.phone || "Não informado"}</p>
                    </article>
                    <article className="rounded-2xl border border-border/80 bg-background p-4 dark:border-white/15 dark:bg-[#20332b]">
                      <CalendarDays className="mb-3 text-primary" size={18} aria-hidden="true" />
                      <p className="text-xs text-muted-foreground">Nascimento</p>
                      <p className="mt-1 text-sm font-medium">{formatDate(patient.birth_date)}</p>
                    </article>
                    <article className="rounded-2xl border border-border/80 bg-background p-4 dark:border-white/15 dark:bg-[#20332b]">
                      <MapPin className="mb-3 text-primary" size={18} aria-hidden="true" />
                      <p className="text-xs text-muted-foreground">Cidade</p>
                      <p className="mt-1 text-sm font-medium">{patient.city || "Não informada"}</p>
                    </article>
                    <article className="rounded-2xl border border-border/80 bg-background p-4 dark:border-white/15 dark:bg-[#20332b]">
                      <UserRound className="mb-3 text-primary" size={18} aria-hidden="true" />
                      <p className="text-xs text-muted-foreground">Ocupação</p>
                      <p className="mt-1 text-sm font-medium">{patient.occupation || "Não informada"}</p>
                    </article>
                    <article className="rounded-2xl border border-border/80 bg-background p-4 dark:border-white/15 dark:bg-[#20332b]">
                      <UserRound className="mb-3 text-primary" size={18} aria-hidden="true" />
                      <p className="text-xs text-muted-foreground">Sexo</p>
                      <p className="mt-1 text-sm font-medium">
                        {patient.gender === "M" ? "Masculino" : patient.gender === "F" ? "Feminino" : patient.gender === "outro" ? "Outro" : "Não informado"}
                      </p>
                    </article>
                  </div>

                  <div className="rounded-2xl border border-dashed p-5 text-sm text-muted-foreground">
                    <p className="font-medium text-foreground mb-1">Acesso rápido</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {TABS.filter((t) => t.key !== "central").map((tab) => (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setTab(tab.key)}
                          className="flex items-center gap-1.5 rounded-md border bg-background px-3 py-1.5 text-xs font-medium hover:bg-muted transition-colors"
                        >
                          {tab.icon}{tab.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ── Perfil ── */}
              {activeTab === "perfil" && (
                <form className="max-w-2xl space-y-4 rounded-3xl border border-border/80 bg-background shadow-sm dark:border-white/15 dark:bg-[#20332b] p-5" onSubmit={handleSubmit}>
                  <div className="flex items-center gap-2 border-b pb-4">
                    <Pencil size={18} className="text-primary" aria-hidden="true" />
                    <div>
                      <h2 className="font-semibold">Dados cadastrais</h2>
                      <p className="text-sm text-muted-foreground">Informações do paciente neste workspace.</p>
                    </div>
                  </div>
                  {error && <p role="alert" className="rounded-md border border-destructive/30 bg-background p-3 text-sm text-destructive">{error}</p>}
                  <div className="space-y-2">
                    <Label htmlFor="ws-detail-name">Nome</Label>
                    <Input id="ws-detail-name" value={form.name} onChange={(e) => updateField("name", e.target.value)} required />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="ws-detail-birth">Nascimento</Label>
                      <Input id="ws-detail-birth" type="date" value={form.birth_date} onChange={(e) => updateField("birth_date", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ws-detail-gender">Sexo</Label>
                      <select id="ws-detail-gender" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={form.gender} onChange={(e) => updateField("gender", e.target.value)}>
                        <option value="">Não informado</option>
                        <option value="M">Masculino</option>
                        <option value="F">Feminino</option>
                        <option value="outro">Outro</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="ws-detail-email">E-mail</Label>
                      <Input id="ws-detail-email" type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ws-detail-phone">Telefone</Label>
                      <Input id="ws-detail-phone" type="tel" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="ws-detail-occupation">Ocupação</Label>
                      <Input id="ws-detail-occupation" value={form.occupation} onChange={(e) => updateField("occupation", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ws-detail-city">Cidade</Label>
                      <Input id="ws-detail-city" value={form.city} onChange={(e) => updateField("city", e.target.value)} />
                    </div>
                  </div>
                  <Button type="submit" disabled={saving}>
                    <Save size={16} aria-hidden="true" />{saving ? "Salvando..." : "Salvar alterações"}
                  </Button>
                </form>
              )}

              {/* ── Anamnese ── */}
              {/* Depois de aberta fica montada, para não perder o que foi digitado ao trocar de aba. */}
              {(activeTab === "anamnese" || anamnesisOpenedFor === patient.id) && (
                <div hidden={activeTab !== "anamnese"}>
                  <WorkspaceAnamnesisForm
                    key={`${workspaceId}:${patient.id}:anamnesis`}
                    workspaceId={workspaceId ?? ""}
                    patient={patient}
                  />
                </div>
              )}

              {/* ── Medidas ── */}
              {activeTab === "medidas" && (
                <div className="space-y-4">
                  <div className="flex justify-end">
                    <Link
                      to={`/workspace/patients/${patient.id}/relatorio-antropometrico`}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-border text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    >
                      <FileDown size={13} aria-hidden="true" /> Relatório PDF
                    </Link>
                  </div>
                  {workspaceId && (
                    <WorkspaceMeasurementCharts
                      key={`${workspaceId}:${patient.id}:charts`}
                      workspaceId={workspaceId}
                      patientId={patient.id}
                    />
                  )}
                  <div data-tour="measurement-form">
                  <PatientAnthropometryTab
                    key={`${workspaceId}:${patient.id}`}
                    patientId={String(patient.id)}
                    patient={{
                      ...patient,
                      // `Patient` (admin) usa `undefined` para campos ausentes; o
                      // workspace usa `null`. Mapeamos null -> undefined sem alterar os dados.
                      email: patient.email ?? undefined,
                      phone: patient.phone ?? undefined,
                      birth_date: patient.birth_date ?? undefined,
                      gender: patient.gender ?? undefined,
                      occupation: patient.occupation ?? undefined,
                      city: patient.city ?? undefined,
                      created_at: patient.created_at ?? undefined,
                    }}
                    workspaceId={workspaceId ?? undefined}
                    workspaceName={workspaceName ?? undefined}
                    workspacePatient={patient}
                  />
                  </div>
                </div>
              )}

              {/* ── Consultas ── */}
              {activeTab === "consultas" && workspaceId && (
                <WorkspaceConsultasTab
                  key={`${workspaceId}:${patient.id}:consultas`}
                  workspaceId={workspaceId}
                  patient={patient}
                />
              )}

              {/* ── Recordatório ── */}
              {activeTab === "recordatorio" && workspaceId && (
                <WorkspaceRecordatorioTab
                  key={`${workspaceId}:${patient.id}:recordatorio`}
                  workspaceId={workspaceId}
                  patient={patient}
                />
              )}

              {/* ── Exames ── */}
              {activeTab === "exames" && workspaceId && (
                <WorkspaceExamesTab
                  key={`${workspaceId}:${patient.id}:exames`}
                  workspaceId={workspaceId}
                  patient={patient}
                  professionalName={professionalName}
                  professionalCrn={professionalCrn}
                  professionalSignatureUrl={professionalSignatureUrl}
                />
              )}

              {/* ── Relatório ── */}
              {activeTab === "relatorio" && workspaceId && (
                <WorkspaceReportsTab
                  key={`${workspaceId}:${patient.id}:relatorio`}
                  workspaceId={workspaceId}
                  patient={patient}
                  professionalName={professionalName}
                  professionalCrn={professionalCrn}
                  professionalSignatureUrl={professionalSignatureUrl}
                />
              )}

              {/* ── Prescrição ── */}
              {activeTab === "prescricao" && workspaceId && (
                <WorkspacePrescriptionTab
                  key={`${workspaceId}:${patient.id}:prescricao`}
                  workspaceId={workspaceId}
                  patientId={patient.id}
                  patientName={patient.name}
                  professionalName={professionalName}
                  professionalCrn={professionalCrn}
                  professionalSignatureUrl={professionalSignatureUrl}
                />
              )}

              {/* ── Planos ── */}
              {activeTab === "planos" && (
                <div className="max-w-2xl space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-semibold">Planos alimentares</h2>
                      <p className="text-sm text-muted-foreground">Dietas e estratégias deste paciente.</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {mealPlansEnabled && (
                        <Button type="button" size="sm" variant="outline"
                          onClick={() => (copyPanelOpen ? closeCopyPanel() : void openCopyPanel())}>
                          <Users size={14} aria-hidden="true" />Copiar de outro paciente
                        </Button>
                      )}
                      {mealPlansEnabled && (
                        <Button type="button" size="sm" variant="outline"
                          onClick={() => setUseTemplateOpen(true)}>
                          <BookOpen size={14} aria-hidden="true" />Usar modelo
                        </Button>
                      )}
                      <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                        <Link data-tour="plan-new" to={`/workspace/patients/${patient.id}/plan/novo${templateId ? `?templateId=${templateId}` : ""}`}>
                          <BookOpen size={14} aria-hidden="true" />{templateId ? "Criar plano do modelo" : "Novo plano"}
                        </Link>
                      </Button>
                    </div>
                  </div>
                  {mealPlansEnabled && (
                    <WorkspaceUseTemplateDialog
                      open={useTemplateOpen}
                      onOpenChange={setUseTemplateOpen}
                      workspaceId={workspaceId}
                      patientId={patient.id}
                    />
                  )}
                  {templateId && (
                    <div className="rounded-md border border-border bg-primary/5 px-4 py-3 flex items-center gap-3">
                      <BookOpen size={16} className="text-primary shrink-0" />
                      <p className="text-sm text-primary">Modelo selecionado — clique em <strong>Criar plano do modelo</strong> para pré-preencher o editor com as refeições do template.</p>
                    </div>
                  )}
                  {mealPlanActionError && !mealPlanToDelete && (
                    <p role="alert" className="rounded-md border border-destructive/30 bg-background p-3 text-sm text-destructive">{mealPlanActionError}</p>
                  )}
                  {copyPanelOpen && mealPlansEnabled && (
                    <div className="rounded-md border border-border bg-primary/5 p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-foreground">Copiar plano de outro paciente</p>
                        <button type="button" onClick={closeCopyPanel}
                          className="text-xs text-muted-foreground hover:text-foreground">Fechar</button>
                      </div>

                      {loadingCopyPatients && (
                        <p role="status" className="text-sm text-muted-foreground flex items-center gap-2">
                          <Loader2 size={14} className="animate-spin" aria-hidden="true" />Carregando pacientes…
                        </p>
                      )}
                      {copyPatientsError && <p role="alert" className="text-sm text-destructive">{copyPatientsError}</p>}
                      {!loadingCopyPatients && !copyPatientsError && copyPatients.length === 0 && (
                        <p className="text-sm text-muted-foreground">Nenhum outro paciente neste workspace.</p>
                      )}

                      {!loadingCopyPatients && copyPatients.length > 0 && (
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="space-y-1.5">
                            <Label htmlFor="copy-meal-src-patient" className="text-xs">Paciente de origem</Label>
                            <select id="copy-meal-src-patient"
                              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                              value={sourcePatientId} disabled={copyingMealPlan}
                              onChange={(e) => void handleSourcePatientChange(e.target.value)}>
                              <option value="">Selecione um paciente</option>
                              {copyPatients.map((p) => <option key={p.id} value={String(p.id)}>{p.name}</option>)}
                            </select>
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor="copy-meal-src-plan" className="text-xs">Plano alimentar</Label>
                            <select id="copy-meal-src-plan"
                              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                              value={sourceMealPlanId}
                              disabled={!sourcePatientId || loadingSourceMealPlans || sourceMealPlans.length === 0 || copyingMealPlan}
                              onChange={(e) => setSourceMealPlanId(e.target.value)}>
                              <option value="">{loadingSourceMealPlans ? "Carregando planos…" : "Selecione um plano"}</option>
                              {sourceMealPlans.map((p) => <option key={p.id} value={String(p.id)}>{p.title || "Plano alimentar"}</option>)}
                            </select>
                            {sourcePatientId && !loadingSourceMealPlans && sourceMealPlans.length === 0 && !copyMealPlanError && (
                              <p className="text-xs text-muted-foreground">Nenhum plano alimentar neste paciente</p>
                            )}
                          </div>
                        </div>
                      )}

                      {copyMealPlanError && <p role="alert" className="text-sm text-destructive">{copyMealPlanError}</p>}

                      {copyPatients.length > 0 && (
                        <Button type="button" size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground"
                          disabled={!sourceMealPlanId || loadingSourceMealPlans || copyingMealPlan}
                          onClick={() => void handleCopyFromPatient()}>
                          {copyingMealPlan
                            ? <><Loader2 size={14} className="animate-spin" aria-hidden="true" />Copiando…</>
                            : <><Copy size={14} aria-hidden="true" />Copiar para {patient.name}</>}
                        </Button>
                      )}
                    </div>
                  )}
                  {!mealPlansEnabled ? (
                    <p role="status" className="rounded-2xl border border-dashed p-4 text-sm text-muted-foreground">
                      Módulo de planos alimentares não está ativo neste ambiente.
                    </p>
                  ) : !visibleMealPlanSnapshot || visibleMealPlanSnapshot.status === "loading" ? (
                    <p role="status" className="rounded-2xl border border-border/80 bg-background p-4 dark:border-white/15 dark:bg-[#20332b] text-sm text-muted-foreground">
                      Carregando planos alimentares...
                    </p>
                  ) : visibleMealPlanSnapshot.status === "error" ? (
                    <p role="alert" className="rounded-2xl border border-destructive/30 bg-background p-4 dark:border-red-400/40 dark:bg-red-400/10 text-sm text-destructive">
                      {visibleMealPlanSnapshot.error}
                    </p>
                  ) : visibleMealPlanSnapshot.plans.length === 0 ? (
                    <div className="rounded-2xl border border-dashed p-8 text-center">
                      <BookOpen className="mx-auto mb-3 text-muted-foreground" size={28} aria-hidden="true" />
                      <p className="text-sm font-medium">Nenhum plano alimentar criado</p>
                      <p className="mt-1 text-sm text-muted-foreground">Monte a primeira estratégia alimentar do paciente.</p>
                      <Button asChild size="sm" className="mt-4">
                        <Link to={`/workspace/patients/${patient.id}/plan/novo`}>Criar primeiro plano</Link>
                      </Button>
                    </div>
                  ) : (
                    <ul className="divide-y rounded-2xl border border-border/80 dark:border-white/15">
                      {visibleMealPlanSnapshot.plans.map((plan) => (
                        <li key={plan.id} className="flex items-start justify-between gap-3 p-4">
                          <div className="min-w-0">
                            <Link
                              className="block text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              to={`/workspace/patients/${patient.id}/plan/${plan.id}`}
                            >
                              {plan.title || "Plano alimentar"}
                            </Link>
                            <p className="mt-1 text-xs text-muted-foreground">{formatDate(plan.start_date || plan.created_at || null)}</p>
                          </div>
                           <div className="flex shrink-0 items-center gap-2">
                           <Button type="button" size="sm" variant="outline"
                             disabled={plan.id == null || duplicatingMealPlanId === plan.id || deletingMealPlanId === plan.id || copyingMealPlan}
                            onClick={() => void handleDuplicateMealPlan(plan)}>
                            {duplicatingMealPlanId === plan.id
                              ? <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                              : <Copy size={14} aria-hidden="true" />}
                            Duplicar
                          </Button>
                           <Button type="button" size="sm" variant="outline"
                             className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                             aria-label={`Excluir ${plan.title || "plano alimentar"}`}
                             disabled={plan.id == null || duplicatingMealPlanId === plan.id || deletingMealPlanId === plan.id || copyingMealPlan}
                             onClick={() => { setMealPlanActionError(""); setMealPlanToDelete(plan); }}>
                             <Trash2 size={14} aria-hidden="true" />Excluir
                           </Button>
                           </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* ── Treinos ── */}
              {activeTab === "treinos" && (
                <WorkspaceTrainingTab
                  key={`${workspaceId}:${patient.id}:training`}
                  workspaceId={workspaceId ?? ""}
                  patient={patient}
                  professional={{ name: professionalName, registration: professionalCrn, signatureUrl: professionalSignatureUrl }}
                />
              )}
              </Suspense>

              <AlertDialog
                open={mealPlanToDelete !== null}
                onOpenChange={(open) => { if (!open && deletingMealPlanId === null) setMealPlanToDelete(null); }}
              >
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Excluir plano alimentar?</AlertDialogTitle>
                    <AlertDialogDescription>
                      O plano <strong>{mealPlanToDelete?.title || "Plano alimentar"}</strong> e suas refeições serão removidos deste paciente.
                      Essa ação não pode ser desfeita.
                    </AlertDialogDescription>
                  {mealPlanActionError && (
                    <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
                      {mealPlanActionError}
                    </p>
                  )}
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel disabled={deletingMealPlanId !== null}>Cancelar</AlertDialogCancel>
                    <Button
                      type="button"
                      variant="destructive"
                      disabled={deletingMealPlanId !== null}
                      onClick={() => void handleDeleteMealPlan()}
                    >
                      {deletingMealPlanId !== null ? <Loader2 size={14} className="animate-spin" aria-hidden="true" /> : <Trash2 size={14} aria-hidden="true" />}
                      {deletingMealPlanId !== null ? "Excluindo…" : "Excluir plano"}
                    </Button>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

            </div>
          </>
        )}
      </div>
    </main>
  );
}
