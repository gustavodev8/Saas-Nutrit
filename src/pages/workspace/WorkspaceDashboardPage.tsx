import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, BookOpen, CalendarDays, CheckCircle2, ChevronRight, TrendingUp, Users } from "lucide-react";
import { useWorkspaceAuth } from "@/contexts/WorkspaceAuthContext";
import { workspaceSupabase } from "@/lib/workspaceSupabase";
import { LeafLoader } from "@/components/workspace/LeafLoader";
import { WorkspaceOnboarding } from "@/components/workspace/WorkspaceOnboarding";
import {
  fetchRecentConsultations,
  fetchConsultationCountThisMonth,
  CONSULTATION_TYPE_LABELS,
  CONSULTATION_STATUS_META,
  type ConsultationStatus,
} from "@/lib/workspaceConsultations";
import { fetchWorkspaceInfo } from "@/lib/workspaceSettings";
import { cn } from "@/lib/utils";
import {
  PANEL_CARD,
  PANEL_PRIMARY_BUTTON,
  PANEL_ROW_HOVER,
  PanelHeader,
  PanelPage,
  PanelStat,
} from "@/components/workspace/WorkspacePage";

const AVATAR_CLS =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e3f1e8] text-xs font-bold text-primary dark:bg-emerald-400/15 dark:text-emerald-200";

interface RecentPatient { id: number; name: string; created_at: string }

interface DashboardData {
  patientCount: number;
  patientsThisMonth: number;
  patientsWithRecentMeasurement: number;
  recentPatients: RecentPatient[];
  consultationsThisMonth: number;
  recentConsultations: Array<{
    id: number; patient_id: number; patient_name: string;
    consulted_at: string; type: string; status: ConsultationStatus; duration_min: number | null;
  }>;
  displayName: string | null;
}

async function fetchDashboardData(workspaceId: string): Promise<DashboardData> {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const ago30 = thirtyDaysAgo.toISOString().slice(0, 10);

  const firstOfMonth = new Date();
  firstOfMonth.setDate(1);
  firstOfMonth.setHours(0, 0, 0, 0);
  const monthStart = firstOfMonth.toISOString();

  const [countRes, monthRes, recentRes, measuredRes, consultMonth, recentConsult, wsInfo] = await Promise.all([
    workspaceSupabase
      .from("patients").select("id", { count: "exact" }).eq("workspace_id", workspaceId).is("archived_at", null),
    workspaceSupabase
      .from("patients").select("id", { count: "exact", head: true })
      .eq("workspace_id", workspaceId).is("archived_at", null).gte("created_at", monthStart),
    workspaceSupabase
      .from("patients").select("id, name, created_at")
      .eq("workspace_id", workspaceId).is("archived_at", null).order("created_at", { ascending: false }).limit(5),
    workspaceSupabase
      .from("measurements").select("patient_id")
      .eq("workspace_id", workspaceId).gte("assessment_date", ago30),
    fetchConsultationCountThisMonth(workspaceId).catch(() => 0),
    fetchRecentConsultations(workspaceId, 5).catch(() => []),
    fetchWorkspaceInfo(workspaceId).catch(() => null),
  ]);

  const measuredPatientIds = new Set(
    ((measuredRes.data ?? []) as { patient_id: number }[]).map((r) => r.patient_id)
  );
  const activeIds = new Set(((countRes.data ?? []) as { id: number }[]).map((r) => r.id));
  for (const id of measuredPatientIds) if (!activeIds.has(id)) measuredPatientIds.delete(id);

  return {
    patientCount:                countRes.count   ?? 0,
    patientsThisMonth:           monthRes.count   ?? 0,
    patientsWithRecentMeasurement: measuredPatientIds.size,
    recentPatients:              (recentRes.data  ?? []) as RecentPatient[],
    consultationsThisMonth:      consultMonth,
    recentConsultations:         recentConsult,
    displayName:                 wsInfo?.display_name ?? null,
  };
}

function getInitials(name: string) {
  return name.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase();
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "hoje";
  if (days === 1) return "ontem";
  if (days < 7) return `${days} dias atrás`;
  if (days < 30) return `${Math.floor(days / 7)} sem. atrás`;
  return `${Math.floor(days / 30)} mes${Math.floor(days / 30) > 1 ? "es" : ""} atrás`;
}

export function WorkspaceDashboardPage() {
  type ActivityItem =
    | { kind: "patient"; key: string; date: number; id: number; name: string }
    | { kind: "consultation"; key: string; date: number; patientId: number; patientName: string; status: ConsultationStatus; typeLabel: string };

  const { membership, userEmail } = useWorkspaceAuth();
  const [data, setData]   = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  const workspaceId = membership?.workspaceId ?? null;

  useEffect(() => {
    if (!workspaceId) return;
    fetchDashboardData(workspaceId)
      .then(setData)
      .catch(() => setData({ patientCount: 0, patientsThisMonth: 0, patientsWithRecentMeasurement: 0, recentPatients: [], consultationsThisMonth: 0, recentConsultations: [], displayName: null }))
      .finally(() => setLoading(false));
  }, [workspaceId]);

  // Feed unificado: pacientes novos + consultas recentes, mais recentes primeiro.
  const activity = useMemo<ActivityItem[]>(() => {
    if (!data) return [];
    const patientItems = data.recentPatients.map((p): ActivityItem => ({
      kind: "patient",
      key: `p${p.id}`,
      date: new Date(p.created_at).getTime(),
      id: p.id,
      name: p.name,
    }));
    const consultationItems = data.recentConsultations.map((c): ActivityItem => ({
      kind: "consultation",
      key: `c${c.id}`,
      date: new Date(c.consulted_at + "T12:00:00").getTime(),
      patientId: c.patient_id,
      patientName: c.patient_name,
      status: c.status,
      typeLabel: CONSULTATION_TYPE_LABELS[c.type as keyof typeof CONSULTATION_TYPE_LABELS] ?? c.type,
    }));
    return [...patientItems, ...consultationItems]
      .sort((a, b) => b.date - a.date)
      .slice(0, 6);
  }, [data]);

  const firstName =
    data?.displayName?.trim().split(" ")[0] ||
    userEmail?.split("@")[0] ||
    "Nutricionista";

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#f6faf7] dark:bg-[#182620]">
        <LeafLoader size="lg" label="Carregando dashboard..." />
      </div>
    );
  }

  const inactiveCount = data
    ? Math.max(0, data.patientCount - data.patientsWithRecentMeasurement)
    : 0;

  const stats = [
    { icon: Users,        label: "Pacientes",      value: data?.patientCount ?? 0,                  sub: "total",      to: "/workspace/patients" },
    { icon: TrendingUp,   label: "Novos este mês", value: data?.patientsThisMonth ?? 0,             sub: "adicionados", to: "/workspace/patients" },
    { icon: CalendarDays, label: "Consultas",      value: data?.consultationsThisMonth ?? 0,        sub: "este mês",   to: "/workspace/agenda" },
    { icon: TrendingUp,   label: "Ativos 30 dias", value: data?.patientsWithRecentMeasurement ?? 0, sub: "avaliados",  to: "/workspace/patients" },
  ];

  const today = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <PanelPage>
      {/* Boas-vindas */}
      <PanelHeader
        eyebrow={today.charAt(0).toUpperCase() + today.slice(1)}
        title={<span className="break-words">Olá, {firstName}</span>}
        subtitle="Visão geral da sua área clínica"
        actions={
          <Link to="/workspace/patients" className={PANEL_PRIMARY_BUTTON}>
            <Users size={16} aria-hidden="true" /> Ver pacientes{" "}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        }
      />

      <WorkspaceOnboarding />

      {/* Indicadores (cada cartão leva à lista relevante) */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(({ icon, label, value, sub, to }, index) => (
          <Link
            key={label}
            to={to}
            className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
          >
            <PanelStat index={index} icon={icon} label={label} value={value} hint={sub} />
          </Link>
        ))}
      </div>

      {/* Corpo: feed (2/3) + aside (1/3). A grade é sempre preenchida. */}
      <div className="grid gap-5 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">Atividade recente</h2>
            <Link to="/workspace/agenda" className="text-sm font-semibold text-primary hover:underline dark:text-emerald-300">
              Ver agenda
            </Link>
          </div>
          <div className={cn(PANEL_CARD, "divide-y divide-border/60 overflow-hidden dark:divide-white/10")}>
            {activity.length === 0 ? (
              <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground dark:bg-white/10">
                  <CalendarDays size={24} aria-hidden="true" />
                </span>
                <p className="text-sm font-semibold text-foreground">Sem atividade recente</p>
                <Link to="/workspace/patients" className="text-sm font-semibold text-primary hover:underline dark:text-emerald-300">
                  Adicionar paciente
                </Link>
              </div>
            ) : (
              activity.map((item) =>
                item.kind === "patient" ? (
                  <Link
                    key={item.key}
                    to={`/workspace/patients/${item.id}`}
                    className={cn("group flex items-center gap-3 px-4 py-3.5 sm:px-5", PANEL_ROW_HOVER)}
                  >
                    <div className={AVATAR_CLS}>{getInitials(item.name)}</div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-primary">{item.name}</p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Users size={12} aria-hidden="true" />
                        Novo paciente
                      </p>
                    </div>
                    <p className="shrink-0 text-xs text-muted-foreground">
                      {timeAgo(new Date(item.date).toISOString())}
                    </p>
                  </Link>
                ) : (
                  <Link
                    key={item.key}
                    to={`/workspace/patients/${item.patientId}?tab=consultas`}
                    className={cn("flex items-center gap-3 px-4 py-3.5 sm:px-5", PANEL_ROW_HOVER)}
                  >
                    <div className={AVATAR_CLS}>{getInitials(item.patientName)}</div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{item.patientName}</p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                        <CalendarDays size={12} className="text-muted-foreground" aria-hidden="true" />
                        <span className="text-xs text-muted-foreground">Consulta</span>
                        <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold dark:border-border dark:bg-muted dark:text-foreground", CONSULTATION_STATUS_META[item.status].cls)}>
                          {CONSULTATION_STATUS_META[item.status].label}
                        </span>
                        <span className="text-xs text-muted-foreground">{item.typeLabel}</span>
                      </div>
                    </div>
                    <p className="shrink-0 text-xs text-muted-foreground">
                      {new Date(item.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })}
                    </p>
                  </Link>
                )
              )
            )}
          </div>
        </section>

        <aside className="space-y-5">
          {/* Pendências (sempre presente) */}
          {inactiveCount > 0 ? (
            <div className="flex flex-col gap-3 rounded-3xl border border-amber-300 bg-amber-50 p-5 dark:border-amber-800 dark:bg-amber-950/40">
              <div className="flex items-start gap-3">
                <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-amber-950 dark:text-amber-100">
                    {inactiveCount} paciente{inactiveCount !== 1 ? "s" : ""} sem avaliação nos últimos 30 dias
                  </p>
                  <p className="mt-0.5 text-xs text-amber-900 dark:text-amber-200">
                    Considere agendar retorno para manter o acompanhamento em dia.
                  </p>
                </div>
              </div>
              <Link
                to="/workspace/patients"
                className="self-start text-xs font-semibold text-amber-900 underline-offset-2 hover:underline dark:text-amber-200"
              >
                Ver pacientes →
              </Link>
            </div>
          ) : (
            <div className="flex items-start gap-3 rounded-3xl border border-emerald-300 bg-emerald-50 p-5 dark:border-emerald-800 dark:bg-emerald-950/40">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-emerald-950 dark:text-emerald-100">Acompanhamento em dia</p>
                <p className="mt-0.5 text-xs text-emerald-900 dark:text-emerald-200">Nenhuma pendência de avaliação.</p>
              </div>
            </div>
          )}

          {/* Acesso rápido */}
          <div>
            <h2 className="mb-3 text-lg font-bold text-foreground">Acesso rápido</h2>
            <div className={cn(PANEL_CARD, "divide-y divide-border/60 overflow-hidden dark:divide-white/10")}>
              {[
                { to: "/workspace/patients",  Icon: Users,        title: "Pacientes",        desc: "Ver e adicionar pacientes" },
                { to: "/workspace/agenda",    Icon: CalendarDays, title: "Agenda",           desc: "Histórico de consultas" },
                { to: "/workspace/modelos",   Icon: BookOpen,     title: "Modelos de Dieta", desc: "Biblioteca de protocolos" },
              ].map(({ to, Icon, title, desc }) => (
                <Link
                  key={to}
                  to={to}
                  className={cn("group flex min-h-20 items-center justify-between gap-3 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", PANEL_ROW_HOVER)}
                >
                  <div className="flex items-center gap-3">
                    <div className={AVATAR_CLS}>
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">{title}</p>
                      <p className="text-xs text-muted-foreground">{desc}</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="shrink-0 text-muted-foreground motion-safe:transition-transform group-hover:text-primary motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Estado vazio */}
      {data?.patientCount === 0 && (
        <div className={cn(PANEL_CARD, "flex flex-wrap items-center gap-4 p-6")}>
          <span className={AVATAR_CLS}>
            <Users size={20} aria-hidden="true" />
          </span>
          <div>
            <p className="font-semibold text-foreground">Nenhum paciente ainda</p>
            <p className="mt-1 text-sm text-muted-foreground">Adicione seu primeiro paciente para começar</p>
          </div>
          <Link to="/workspace/patients" className={cn(PANEL_PRIMARY_BUTTON, "sm:ml-auto")}>
            Adicionar paciente
          </Link>
        </div>
      )}

    </PanelPage>
  );
}
