import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  Activity,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Dumbbell,
  ExternalLink,
  History,
  Loader2,
  Play,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import PatientPortalDisabledState from "@/components/patient/PatientPortalDisabledState";
import { usePatientPortalAuth } from "@/contexts/usePatientPortalAuth";
import { usePatientPortalSettings } from "@/contexts/usePatientPortalSettings";
import {
  createPortalTrainingLog,
  fetchPortalTrainingLogs,
  fetchPortalTrainingPlans,
} from "@/lib/patientPortalApi";
import type {
  PortalTrainingLog,
  PortalTrainingPlan,
  PortalTrainingSession,
} from "@/lib/portalTrainingTypes";
import { toast } from "sonner";

const today = () => new Date().toISOString().slice(0, 10);
const difficultyLabels = ["", "Leve", "Moderado", "Intenso"] as const;

function formatIsoDate(value?: string | null) {
  if (!value) return null;
  const [year, month, day] = value.slice(0, 10).split("-");
  return year && month && day ? `${day}/${month}/${year}` : value;
}

function MetaChip({ icon: Icon, children }: { icon: typeof Activity; children: ReactNode }) {
  return (
    <span className="inline-flex min-h-8 max-w-full min-w-0 items-center gap-1.5 whitespace-normal break-words rounded-full border border-border/60 bg-background/80 px-3 text-xs font-medium text-muted-foreground max-[390px]:px-2.5">
      <Icon aria-hidden="true" size={14} className="text-primary" />
      {children}
    </span>
  );
}

/** Formato canônico do UUID gerado por `crypto.randomUUID()`. */
type TrainingRequestId = `${string}-${string}-${string}-${string}-${string}`;

type TrainingLogDraft = {
  requestId: TrainingRequestId;
  performedAt: string;
  difficulty: "easy" | "moderate" | "hard";
  notes: string;
  loads: Record<number, string>;
};

function emptyTrainingLogDraft(): TrainingLogDraft {
  return {
    requestId: crypto.randomUUID(),
    performedAt: today(),
    difficulty: "moderate",
    notes: "",
    loads: {},
  };
}

export default function PatientPortalTraining() {
  const { patient } = usePatientPortalAuth();
  const { settings } = usePatientPortalSettings();
  const [plans, setPlans] = useState<PortalTrainingPlan[]>([]);
  const [logs, setLogs] = useState<PortalTrainingLog[]>([]);
  const [selectedVersionId, setSelectedVersionId] = useState<number | null>(null);
  const [focusedSessionId, setFocusedSessionId] = useState<number | null>(null);
  const [activeSessionId, setActiveSessionId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [requestId, setRequestId] = useState(() => crypto.randomUUID());
  const [performedAt, setPerformedAt] = useState(today());
  const [difficulty, setDifficulty] = useState<"easy" | "moderate" | "hard">("moderate");
  const [notes, setNotes] = useState("");
  const [loads, setLoads] = useState<Record<number, string>>({});
  const [logDrafts, setLogDrafts] = useState<Record<number, TrainingLogDraft>>({});
  const loadGeneration = useRef(0);

  const loadData = useCallback(async (patientId: number) => {
    const generation = ++loadGeneration.current;
    setLoading(true);
    setError(null);
    try {
      const nextPlans = await fetchPortalTrainingPlans(patientId);
      const nextLogs = await fetchPortalTrainingLogs(
        patientId,
        nextPlans.map((plan) => plan.id),
      );
      if (generation !== loadGeneration.current) return;
      setPlans(nextPlans);
      setLogs(nextLogs);
      setSelectedVersionId((current) =>
        nextPlans.some((plan) => plan.id === current) ? current : (nextPlans[0]?.id ?? null),
      );
      setActiveSessionId((current) =>
        nextPlans.some((plan) => plan.sessions.some((session) => session.id === current))
          ? current
          : null,
      );
      setFocusedSessionId((current) => {
        return nextPlans.some((plan) => plan.sessions.some((session) => session.id === current))
          ? current
          : (nextPlans[0]?.sessions[0]?.id ?? null);
      });
    } catch (loadError) {
      if (generation !== loadGeneration.current) return;
      setError(
        loadError instanceof Error ? loadError.message : "Não foi possível carregar os treinos.",
      );
    } finally {
      if (generation === loadGeneration.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    setPlans([]);
    setLogs([]);
    setLogDrafts({});
    if (patient?.id) void loadData(patient.id);
    return () => {
      loadGeneration.current += 1;
    };
  }, [patient?.id, loadData]);

  const selectedPlan = plans.find((plan) => plan.id === selectedVersionId) ?? null;
  const selectedPlanId = selectedPlan?.id ?? null;
  const selectedSessionsCount = selectedPlan?.sessions.length ?? 0;
  const focusedSession =
    selectedPlan?.sessions.find((session) => session.id === focusedSessionId) ??
    selectedPlan?.sessions[0] ??
    null;
  const focusedSessionIndex = focusedSession
    ? (selectedPlan?.sessions.findIndex((session) => session.id === focusedSession.id) ?? -1)
    : -1;
  const activeSession =
    selectedPlan?.sessions.find((session) => session.id === activeSessionId) ?? null;

  // Lista de sessões com rolagem horizontal: o fade da direita só aparece quando há conteúdo fora da tela.
  const sessionsScrollRef = useRef<HTMLDivElement>(null);
  const [sessionsFadeRight, setSessionsFadeRight] = useState(false);
  const updateSessionsFade = useCallback(() => {
    const el = sessionsScrollRef.current;
    if (!el) return;
    setSessionsFadeRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);
  useEffect(() => {
    updateSessionsFade();
    window.addEventListener("resize", updateSessionsFade);
    return () => window.removeEventListener("resize", updateSessionsFade);
  }, [updateSessionsFade, selectedPlanId, selectedSessionsCount]);

  if (!settings.navigation.training) {
    return (
      <PatientPortalDisabledState
        title="Treinos temporariamente ocultos"
        description="O responsável pelo portal retirou este módulo da navegação."
      />
    );
  }

  const resetForm = (draft: TrainingLogDraft = emptyTrainingLogDraft()) => {
    setRequestId(draft.requestId);
    setPerformedAt(draft.performedAt);
    setDifficulty(draft.difficulty);
    setNotes(draft.notes);
    setLoads({ ...draft.loads });
  };

  const saveCurrentDraft = () => {
    if (activeSessionId === null) return;
    setLogDrafts((current) => ({
      ...current,
      [activeSessionId]: { requestId, performedAt, difficulty, notes, loads: { ...loads } },
    }));
  };

  const switchToSession = (sessionId: number) => {
    saveCurrentDraft();
    setFocusedSessionId(sessionId);
    setActiveSessionId(null);
    resetForm(logDrafts[sessionId]);
  };

  const cancelSessionForm = () => {
    if (activeSessionId !== null) {
      setLogDrafts((current) => {
        const next = { ...current };
        delete next[activeSessionId];
        return next;
      });
    }
    setActiveSessionId(null);
    resetForm();
  };

  const openSessionForm = (session: PortalTrainingSession) => {
    setFocusedSessionId(session.id);
    setActiveSessionId(session.id);
    resetForm(logDrafts[session.id]);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!patient?.id || !selectedPlan || !activeSession || saving) return;

    setSaving(true);
    let success = false;
    try {
      success = await createPortalTrainingLog({
        requestId,
        versionId: selectedPlan.id,
        sessionId: activeSession.id,
        patientId: patient.id,
        performedAt: new Date(`${performedAt}T12:00:00`).toISOString(),
        difficulty,
        notes,
        loads: activeSession.exercises.map((exercise) => ({
          exerciseId: exercise.id,
          exerciseName: exercise.name,
          loadUsed: loads[exercise.id] ?? "",
        })),
      });
    } catch {
      success = false;
    } finally {
      setSaving(false);
    }

    if (!success) {
      toast.error("Não foi possível registrar o treino. Tente novamente.");
      return;
    }

    toast.success("Treino registrado com sucesso.");
    setLogDrafts((current) => {
      const next = { ...current };
      delete next[activeSession.id];
      return next;
    });
    setActiveSessionId(null);
    resetForm();
    await loadData(patient.id);
  };

  if (loading) {
    return (
      <div role="status" aria-live="polite" className="space-y-4" aria-busy="true">
        <span className="sr-only">Carregando suas fichas de treino</span>
        <div className="rounded-3xl bg-primary/90 p-6 text-primary-foreground shadow-sm">
          <div className="h-3 w-28 animate-pulse rounded bg-white/25" />
          <div className="mt-4 h-7 w-52 animate-pulse rounded bg-white/25" />
          <div className="mt-3 h-4 max-w-sm animate-pulse rounded bg-white/20" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[0, 1].map((item) => (
            <Card key={item} className="rounded-3xl border-border/60">
              <CardContent className="space-y-3 p-5">
                <div className="h-5 w-2/3 animate-pulse rounded bg-muted" />
                <div className="h-4 w-full animate-pulse rounded bg-muted/70" />
                <div className="h-16 w-full animate-pulse rounded-2xl bg-muted/50" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="training-sans -mx-2 space-y-4 rounded-2xl bg-muted/20 p-2 pb-[calc(env(safe-area-inset-bottom)+5rem)] sm:mx-0 sm:p-4 sm:pb-4">
      <section className="rounded-xl border border-border/70 bg-card p-4 shadow-sm max-[390px]:p-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
              Acompanhamento
            </p>
            <h1 className="training-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Meus treinos
            </h1>
            <p className="text-sm leading-6 text-muted-foreground">
              Consulte sua ficha e registre cada sessão realizada no seu ritmo.
            </p>
          </div>
          {selectedPlan ? (
            <div className="flex max-w-full shrink-0 items-center gap-2 rounded-lg border border-border/70 bg-muted/30 px-3 py-2 text-sm">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Dumbbell aria-hidden="true" size={16} />
              </span>
              <span className="text-foreground">
                <strong className="block text-sm leading-4">{selectedPlan.sessions.length}</strong>
                <span className="text-[11px] text-muted-foreground">
                  {selectedPlan.sessions.length === 1 ? "sessão disponível" : "sessões disponíveis"}
                </span>
              </span>
            </div>
          ) : null}
        </div>
      </section>

      {error ? (
        <Card role="alert" className="rounded-3xl border-destructive/30 bg-destructive/[0.03]">
          <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
                <Activity aria-hidden="true" size={18} />
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  Não foi possível carregar seus treinos
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{error}</p>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              className="rounded-xl"
              onClick={() => patient?.id && void loadData(patient.id)}
            >
              <RefreshCw aria-hidden="true" className="mr-2 h-4 w-4" /> Tentar novamente
            </Button>
          </CardContent>
        </Card>
      ) : null}

      {!error && plans.length === 0 ? (
        <Card className="rounded-3xl border-dashed border-border/80 bg-card">
          <CardContent className="flex flex-col items-center px-6 py-10 text-center sm:py-12">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Dumbbell aria-hidden="true" size={24} />
            </div>
            <h2 className="mt-4 text-base font-semibold text-foreground">
              Sua ficha ainda não está disponível
            </h2>
            <p className="mt-1 max-w-md text-sm leading-6 text-muted-foreground">
              Quando uma ficha de treino for liberada para você, ela aparecerá aqui.
            </p>
          </CardContent>
        </Card>
      ) : null}

      {plans.length > 1 ? (
        <section
          aria-labelledby="training-plan-list-title"
          className="space-y-3 rounded-xl border border-border/70 bg-card p-3 shadow-sm sm:p-4"
        >
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Suas fichas
              </p>
              <h2
                id="training-plan-list-title"
                className="mt-1 text-base font-semibold text-foreground"
              >
                Escolha uma ficha
              </h2>
            </div>
            <span className="text-xs text-muted-foreground">{plans.length} disponíveis</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {plans.map((plan, index) => {
              const isSelected = plan.id === selectedVersionId;
              return (
                <button
                  key={plan.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedVersionId(plan.id);
                    setFocusedSessionId(plan.sessions[0]?.id ?? null);
                    setActiveSessionId(null);
                    setLogDrafts({});
                    resetForm();
                  }}
                  className={`rounded-lg border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 max-[390px]:p-3 ${
                    isSelected
                      ? "border-primary bg-primary/[0.08] ring-1 ring-primary/20"
                      : "border-border/60 bg-background hover:border-primary/30 hover:bg-primary/[0.02]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${isSelected ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"}`}
                    >
                      <Dumbbell aria-hidden="true" size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-foreground">{plan.title}</p>
                        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                          v{plan.version}
                        </span>
                        {index === 0 ? (
                          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                            Atual
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                        {plan.goal?.trim() || "Ficha de treino"}
                      </p>
                      <p className="mt-3 text-xs font-medium text-muted-foreground">
                        {plan.sessions.length} {plan.sessions.length === 1 ? "sessão" : "sessões"}
                        {plan.frequency?.trim() ? ` · ${plan.frequency}` : ""}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      ) : null}

      {selectedPlan ? (
        <>
          <Card className="overflow-hidden rounded-xl border-border/70 shadow-sm">
            <CardHeader className="border-b border-border/60 bg-primary/[0.035] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Activity aria-hidden="true" size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="training-display text-xl font-semibold leading-snug sm:text-2xl">
                      {selectedPlan.title}
                    </CardTitle>
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                      Ficha publicada
                    </span>
                  </div>
                  <CardDescription className="mt-1.5 text-sm">
                    {selectedPlan.goal?.trim() || "Acompanhe os exercícios e registre cada sessão."}
                  </CardDescription>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {selectedPlan.frequency?.trim() ? (
                  <MetaChip icon={CalendarDays}>{selectedPlan.frequency}</MetaChip>
                ) : null}
                {selectedPlan.valid_from || selectedPlan.valid_until ? (
                  <MetaChip icon={Clock3}>
                    {formatIsoDate(selectedPlan.valid_from) ?? "Início não informado"} –{" "}
                    {formatIsoDate(selectedPlan.valid_until) ?? "sem data final"}
                  </MetaChip>
                ) : null}
                <MetaChip icon={Dumbbell}>
                  {selectedPlan.sessions.length}{" "}
                  {selectedPlan.sessions.length === 1 ? "sessão" : "sessões"}
                </MetaChip>
              </div>
            </CardHeader>
            {selectedPlan.general_notes?.trim() ? (
              <CardContent className="p-4 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Orientações da ficha
                </p>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-foreground/85">
                  {selectedPlan.general_notes}
                </p>
              </CardContent>
            ) : null}
          </Card>

          <section
            aria-labelledby="training-sessions-title"
            className="space-y-4 rounded-xl border border-border/60 bg-card/65 p-3 shadow-sm sm:p-4"
          >
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                  Programa
                </p>
                <h2
                  id="training-sessions-title"
                  className="training-display text-xl font-semibold text-foreground sm:text-2xl"
                >
                  Sessões da ficha
                </h2>
              </div>
              <span className="text-xs text-muted-foreground">
                {selectedPlan.sessions.length} no total
              </span>
            </div>

            {selectedPlan.sessions.length > 0 ? (
              <div className="relative -mx-4 sm:mx-0">
                <div
                  ref={sessionsScrollRef}
                  onScroll={updateSessionsFade}
                  role="group"
                  aria-label="Sessões da ficha — deslize para o lado para ver todas as sessões"
                  className="overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-0"
                >
                  <nav
                    aria-label="Navegar entre sessões"
                    className="flex w-max min-w-full snap-x snap-mandatory gap-2 sm:w-auto sm:min-w-0"
                  >
                    {selectedPlan.sessions.map((session, index) => {
                      const isFocused = focusedSession?.id === session.id;
                      return (
                        <button
                          key={session.id}
                          type="button"
                          aria-current={isFocused ? "true" : undefined}
                          onClick={() => switchToSession(session.id)}
                          className={`flex min-h-11 min-w-32 max-w-56 snap-start items-center gap-2 rounded-lg border px-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:min-w-36 ${
                            isFocused
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border/60 bg-card text-muted-foreground hover:border-primary/25 hover:bg-primary/[0.025]"
                          }`}
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold ${isFocused ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                          >
                            {String.fromCharCode(65 + index)}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-xs font-semibold">
                              {session.title}
                            </span>
                            <span className="mt-0.5 block text-[10px] opacity-75">
                              {session.exercises.length}{" "}
                              {session.exercises.length === 1 ? "exercício" : "exercícios"}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </nav>
                </div>
                {/* Fade na borda direita: avisa que há mais sessões à direita quando a lista realmente rola. */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-card to-transparent transition-opacity duration-200 ${sessionsFadeRight ? "opacity-100" : "opacity-0"}`}
                />
              </div>
            ) : null}

            {selectedPlan.sessions.length > 0 ? (
              <div>
                {selectedPlan.sessions
                  .filter((session) => session.id === focusedSession?.id)
                  .map((session) => {
                    const sessionIndex = focusedSessionIndex;
                    const sessionLogs = logs.filter(
                      (log) =>
                        log.version_id === selectedPlan.id && log.workout_session_id === session.id,
                    );
                    const isActive = activeSessionId === session.id;
                    return (
                      <Card
                        key={session.id}
                        className={`overflow-visible rounded-xl border-border/70 shadow-sm transition-shadow motion-reduce:transition-none ${isActive ? "ring-1 ring-primary/25" : ""}`}
                      >
                        <CardHeader className="rounded-t-xl border-b border-border/60 bg-muted/[0.12] p-4 pb-3 sm:p-5 sm:pb-3">
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div className="flex items-start gap-3">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                                <span className="text-sm font-bold">
                                  {String.fromCharCode(65 + sessionIndex)}
                                </span>
                              </div>
                              <div className="min-w-0">
                                <CardTitle className="training-display break-words text-xl font-semibold sm:text-2xl">
                                  {session.title}
                                </CardTitle>
                                {session.notes?.trim() ? (
                                  <CardDescription className="mt-1.5 leading-5">
                                    {session.notes}
                                  </CardDescription>
                                ) : null}
                              </div>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted-foreground">
                              <Dumbbell aria-hidden="true" size={14} className="text-primary" />
                              {session.exercises.length}{" "}
                              {session.exercises.length === 1 ? "exercício" : "exercícios"}
                            </span>
                          </div>
                          <p className="mt-4 text-[11px] font-medium text-muted-foreground">
                            Sessão {sessionIndex + 1} de {selectedPlan.sessions.length}
                          </p>
                        </CardHeader>

                        <CardContent className="space-y-3 p-4 pt-0 max-[390px]:px-3.5 max-[390px]:pb-3.5 sm:p-5 sm:pt-0">
                          {session.exercises.length > 0 ? (
                            <div className="overflow-hidden rounded-xl border border-border/60 bg-card">
                              <div className="flex min-h-12 items-center gap-2 px-4 text-sm font-semibold text-foreground max-[390px]:px-3">
                                <Dumbbell
                                  aria-hidden="true"
                                  size={15}
                                  className="shrink-0 text-primary"
                                />
                                <span>Exercícios</span>
                                <span className="rounded-full bg-background px-2 py-0.5 text-xs text-muted-foreground">
                                  {session.exercises.length}
                                </span>
                              </div>
                              <ol className="divide-y border-t border-border/60">
                                {session.exercises.map((exercise, exerciseIndex) => (
                                  <li key={exercise.id} className="bg-background px-3 py-3 sm:px-4">
                                    <div className="flex items-start gap-3">
                                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-[11px] font-bold text-primary">
                                        {String(exerciseIndex + 1).padStart(2, "0")}
                                      </span>
                                      <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-start justify-between gap-2">
                                          <h3 className="break-words font-semibold text-foreground">
                                            {exercise.name}
                                          </h3>
                                          {exercise.demo_url ? (
                                            <a
                                              href={exercise.demo_url}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                            >
                                              Ver demonstração{" "}
                                              <ExternalLink aria-hidden="true" size={13} />
                                            </a>
                                          ) : null}
                                        </div>
                                        <div className="mt-1 flex flex-wrap gap-x-2 gap-y-1 text-sm text-muted-foreground">
                                          <span className="font-semibold text-foreground">
                                            {exercise.sets?.trim() || "—"} ×{" "}
                                            {exercise.repetitions?.trim() || "—"}
                                          </span>
                                          <span aria-hidden="true">·</span>
                                          <span>
                                            {exercise.reference_load?.trim() || "Carga livre"}
                                          </span>
                                          <span aria-hidden="true">·</span>
                                          <span>
                                            {exercise.rest?.trim()
                                              ? `Descanso ${exercise.rest}`
                                              : "Intervalo livre"}
                                          </span>
                                        </div>
                                        {exercise.instructions?.trim() ? (
                                          <details className="group mt-3 rounded-xl border border-border/50 bg-muted/10">
                                            <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between px-3 text-xs font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                                              Orientações de execução
                                              <ChevronRight
                                                aria-hidden="true"
                                                size={14}
                                                className="text-muted-foreground transition-transform group-open:rotate-90 motion-reduce:transition-none"
                                              />
                                            </summary>
                                            <p className="whitespace-pre-wrap border-t border-border/50 px-3 py-2.5 text-sm leading-6 text-muted-foreground">
                                              {exercise.instructions}
                                            </p>
                                          </details>
                                        ) : null}
                                      </div>
                                    </div>
                                  </li>
                                ))}
                              </ol>
                            </div>
                          ) : (
                            <div className="rounded-2xl border border-dashed border-border/70 px-4 py-5 text-sm text-muted-foreground">
                              Esta sessão ainda não tem exercícios detalhados.
                            </div>
                          )}

                          <div className="sticky bottom-[calc(6rem_+_env(safe-area-inset-bottom)_+_0.75rem)] z-10 rounded-2xl border border-border/60 bg-card/95 p-2 shadow-lg backdrop-blur-xl sm:static sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none">
                            <Button
                              type="button"
                              variant={isActive ? "secondary" : "default"}
                              className="min-h-12 w-full rounded-xl sm:w-auto"
                              aria-expanded={isActive}
                              aria-controls={
                                isActive ? `training-log-form-${session.id}` : undefined
                              }
                              onClick={() =>
                                isActive ? setActiveSessionId(null) : openSessionForm(session)
                              }
                            >
                              {!isActive ? (
                                <Play aria-hidden="true" className="mr-2 h-4 w-4 fill-current" />
                              ) : null}
                              {isActive ? "Fechar registro" : "Iniciar e registrar treino"}
                            </Button>
                          </div>

                          {isActive ? (
                            <form
                              id={`training-log-form-${session.id}`}
                              onSubmit={(event) => void handleSubmit(event)}
                              className="space-y-5 rounded-2xl border border-primary/20 bg-primary/[0.035] p-4 shadow-sm max-[390px]:p-3.5 sm:p-5"
                            >
                              <div className="flex items-start gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                  <CheckCircle2 aria-hidden="true" size={17} />
                                </div>
                                <div>
                                  <h3 className="font-semibold text-foreground">
                                    Registrar esta sessão
                                  </h3>
                                  <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                                    Informe como foi o treino. O registro fica no seu histórico.
                                  </p>
                                </div>
                              </div>

                              <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                  <Label htmlFor={`performed-${session.id}`}>Data do treino</Label>
                                  <Input
                                    id={`performed-${session.id}`}
                                    type="date"
                                    required
                                    max={today()}
                                    value={performedAt}
                                    onChange={(event) => setPerformedAt(event.target.value)}
                                    className="rounded-xl"
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor={`difficulty-${session.id}`}>
                                    Dificuldade percebida
                                  </Label>
                                  <select
                                    id={`difficulty-${session.id}`}
                                    value={difficulty}
                                    onChange={(event) =>
                                      setDifficulty(event.target.value as typeof difficulty)
                                    }
                                    className="flex h-11 min-h-11 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                  >
                                    <option value="easy">Leve</option>
                                    <option value="moderate">Moderado</option>
                                    <option value="hard">Intenso</option>
                                  </select>
                                </div>
                              </div>

                              {session.exercises.length > 0 ? (
                                <fieldset className="space-y-3">
                                  <legend className="text-sm font-semibold text-foreground">
                                    Carga usada por exercício{" "}
                                    <span className="font-normal text-muted-foreground">
                                      (opcional)
                                    </span>
                                  </legend>
                                  <div className="grid gap-3 sm:grid-cols-2">
                                    {session.exercises.map((exercise) => (
                                      <div key={exercise.id} className="space-y-2">
                                        <Label
                                          htmlFor={`load-${exercise.id}`}
                                          className="text-xs leading-5"
                                        >
                                          {exercise.name}
                                        </Label>
                                        <Input
                                          id={`load-${exercise.id}`}
                                          value={loads[exercise.id] ?? ""}
                                          onChange={(event) =>
                                            setLoads((current) => ({
                                              ...current,
                                              [exercise.id]: event.target.value,
                                            }))
                                          }
                                          placeholder="Ex.: 20 kg"
                                          className="rounded-xl"
                                        />
                                      </div>
                                    ))}
                                  </div>
                                </fieldset>
                              ) : null}

                              <div className="space-y-2">
                                <Label htmlFor={`notes-${session.id}`}>
                                  Observações{" "}
                                  <span className="font-normal text-muted-foreground">
                                    (opcional)
                                  </span>
                                </Label>
                                <Textarea
                                  id={`notes-${session.id}`}
                                  value={notes}
                                  onChange={(event) => setNotes(event.target.value)}
                                  placeholder="Anote como se sentiu ou algo que queira lembrar."
                                  className="min-h-24 resize-y rounded-xl"
                                />
                              </div>
                              <div className="sticky bottom-[calc(6rem_+_env(safe-area-inset-bottom)_+_0.75rem)] z-10 -mx-4 flex flex-col-reverse gap-2 border-t border-border/60 bg-card/95 px-4 pb-1 pt-3 backdrop-blur-xl sm:static sm:mx-0 sm:flex-row sm:justify-end sm:border-0 sm:bg-transparent sm:p-0">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  className="min-h-11 rounded-xl"
                                  disabled={saving}
                                  onClick={cancelSessionForm}
                                >
                                  Cancelar
                                </Button>
                                <Button
                                  type="submit"
                                  className="min-h-11 rounded-xl"
                                  disabled={saving || !performedAt}
                                >
                                  {saving ? (
                                    <Loader2
                                      aria-hidden="true"
                                      className="mr-2 h-4 w-4 animate-spin"
                                    />
                                  ) : (
                                    <CheckCircle2 aria-hidden="true" className="mr-2 h-4 w-4" />
                                  )}
                                  {saving ? "Salvando…" : "Salvar treino"}
                                </Button>
                              </div>
                            </form>
                          ) : null}

                          {sessionLogs.length > 0 ? (
                            <details className="group rounded-2xl border border-border/60 bg-muted/[0.08]">
                              <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-4 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted/20 focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                                <History aria-hidden="true" size={16} className="text-primary" />
                                <span>Histórico de treinos</span>
                                <span className="rounded-full bg-background px-2 py-0.5 text-xs text-muted-foreground">
                                  {sessionLogs.length}
                                </span>
                                <span className="sr-only">Abrir ou fechar histórico</span>
                              </summary>
                              <div className="space-y-3 border-t border-border/60 px-4 py-3">
                                {sessionLogs.map((log) => (
                                  <article key={log.id} className="rounded-xl bg-background/80 p-3">
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                      <p className="text-sm font-semibold text-foreground">
                                        {new Date(log.performed_at).toLocaleDateString("pt-BR", {
                                          timeZone: "UTC",
                                        })}
                                      </p>
                                      <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                                        {log.perceived_difficulty == null
                                          ? "Dificuldade registrada"
                                          : (difficultyLabels[log.perceived_difficulty] ??
                                            "Dificuldade registrada")}
                                      </span>
                                    </div>
                                    {log.exercises.length > 0 ? (
                                      <ul className="mt-2 space-y-1">
                                        {log.exercises.map((item) => (
                                          <li
                                            key={item.id ?? `${item.exercise_id}-${log.id}`}
                                            className="text-xs leading-5 text-muted-foreground"
                                          >
                                            <span className="font-medium text-foreground/80">
                                              {item.exercise_name}:
                                            </span>{" "}
                                            {item.load_used || "carga não informada"}
                                          </li>
                                        ))}
                                      </ul>
                                    ) : null}
                                    {log.notes?.trim() ? (
                                      <p className="mt-2 whitespace-pre-wrap border-t border-border/50 pt-2 text-xs leading-5 text-muted-foreground">
                                        {log.notes}
                                      </p>
                                    ) : null}
                                  </article>
                                ))}
                              </div>
                            </details>
                          ) : null}
                          {selectedPlan.sessions.length > 1 ? (
                            <div className="flex items-center justify-between border-t border-border/50 pt-4">
                              <Button
                                type="button"
                                variant="ghost"
                                className="min-h-11 rounded-xl px-3"
                                disabled={sessionIndex <= 0}
                                onClick={() => {
                                  const previousSessionId =
                                    selectedPlan.sessions[sessionIndex - 1]?.id;
                                  if (previousSessionId !== undefined)
                                    switchToSession(previousSessionId);
                                }}
                              >
                                <ChevronLeft aria-hidden="true" className="mr-1 h-4 w-4" /> Anterior
                              </Button>
                              <span className="text-xs tabular-nums text-muted-foreground">
                                {sessionIndex + 1} / {selectedPlan.sessions.length}
                              </span>
                              <Button
                                type="button"
                                variant="ghost"
                                className="min-h-11 rounded-xl px-3"
                                disabled={sessionIndex >= selectedPlan.sessions.length - 1}
                                onClick={() => {
                                  const nextSessionId = selectedPlan.sessions[sessionIndex + 1]?.id;
                                  if (nextSessionId !== undefined) switchToSession(nextSessionId);
                                }}
                              >
                                Próxima <ChevronRight aria-hidden="true" className="ml-1 h-4 w-4" />
                              </Button>
                            </div>
                          ) : null}
                        </CardContent>
                      </Card>
                    );
                  })}
              </div>
            ) : (
              <Card className="rounded-3xl border-dashed border-border/80">
                <CardContent className="flex flex-col items-center px-6 py-9 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                    <Activity aria-hidden="true" size={21} />
                  </div>
                  <p className="mt-3 font-semibold text-foreground">Nenhuma sessão cadastrada</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    As sessões desta ficha aparecerão aqui quando forem adicionadas.
                  </p>
                </CardContent>
              </Card>
            )}
          </section>
        </>
      ) : null}
    </div>
  );
}
