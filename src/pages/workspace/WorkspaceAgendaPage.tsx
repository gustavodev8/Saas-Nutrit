import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowDown, ArrowUp, ArrowRight, CalendarCheck, CalendarDays, Users } from "lucide-react";
import { LeafLoader } from "@/components/workspace/LeafLoader";
import { WorkspaceReservationsPanel } from "@/components/workspace/WorkspaceReservationsPanel";
import { useWorkspaceAuth } from "@/contexts/WorkspaceAuthContext";
import {
  fetchRecentConsultations,
  CONSULTATION_TYPE_LABELS,
  CONSULTATION_STATUS_META,
  type ConsultationStatus,
} from "@/lib/workspaceConsultations";
import { cn } from "@/lib/utils";
import {
  PANEL_CARD,
  PANEL_PRIMARY_BUTTON,
  PANEL_ROW_HOVER,
  PANEL_SECONDARY_BUTTON,
  PanelEmpty,
  PanelHeader,
  PanelPage,
  PanelStat,
} from "@/components/workspace/WorkspacePage";

type Row = {
  id: number;
  patient_id: number;
  patient_name: string;
  consulted_at: string;
  type: string;
  status: ConsultationStatus;
  duration_min: number | null;
  notes: string | null;
};

type AgendaView = "reservas" | "consultas";

const fmtDate = (d: string) =>
  new Date(d + "T12:00:00").toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function WorkspaceAgendaPage() {
  const { membership } = useWorkspaceAuth();
  const workspaceId = membership?.workspaceId ?? null;

  const [searchParams, setSearchParams] = useSearchParams();
  const viewParam = searchParams.get("tab");
  const [view, setView] = useState<AgendaView>(
    viewParam === "consultas" ? "consultas" : "reservas",
  );

  const handleSetView = (v: AgendaView) => {
    setView(v);
    setSearchParams({ tab: v }, { replace: true });
  };

  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [migPending, setMigPending] = useState(false);
  const [filter, setFilter] = useState<ConsultationStatus | "todas">("todas");
  const [sortAsc, setSortAsc] = useState(false);

  useEffect(() => {
    if (!workspaceId) return;
    fetchRecentConsultations(workspaceId, 100)
      .then((data) => setRows(data as Row[]))
      .catch((e: Error) => {
        if (e.message === "MIGRATION_PENDING") setMigPending(true);
      })
      .finally(() => setLoading(false));
  }, [workspaceId]);

  const filtered = (filter === "todas" ? rows : rows.filter((r) => r.status === filter))
    .slice()
    .sort((a, b) => {
      const diff = a.consulted_at.localeCompare(b.consulted_at);
      return sortAsc ? diff : -diff;
    });

  return (
    <PanelPage>
      <PanelHeader
        title="Agenda"
        subtitle="Reservas do agendamento online e consultas registradas"
        actions={
          <Link to="/workspace/patients" className={PANEL_PRIMARY_BUTTON}>
            <Users size={16} aria-hidden="true" /> Pacientes{" "}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        }
      />

      {/* View toggle */}
      <div
        role="tablist"
        aria-label="Visão da agenda"
        className="inline-flex gap-1 rounded-2xl border border-border/80 bg-background p-1 shadow-sm dark:border-white/15 dark:bg-[#20332b]"
      >
        {(
          [
            { key: "reservas", label: "Reservas", icon: CalendarCheck },
            { key: "consultas", label: "Consultas", icon: CalendarDays },
          ] as const
        ).map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            role="tab"
            id={`agenda-tab-${key}`}
            aria-controls="agenda-tabpanel"
            aria-selected={view === key}
            onClick={() => handleSetView(key)}
            className={cn(
              "inline-flex min-h-10 items-center gap-1.5 rounded-xl px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              view === key
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon size={15} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="agenda-tabpanel"
        aria-labelledby={`agenda-tab-${view}`}
        tabIndex={0}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        {view === "reservas" &&
          (workspaceId ? (
            <WorkspaceReservationsPanel workspaceId={workspaceId} />
          ) : (
            <div className="flex justify-center py-16">
              <LeafLoader label="Carregando agenda…" />
            </div>
          ))}

        {view === "consultas" && (
          <>
            {migPending && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100">
                <p className="font-semibold mb-1">Funcionalidade indisponível</p>
                <p>
                  A agenda de consultas está temporariamente indisponível. Entre em contato com o
                  suporte para habilitar esta funcionalidade.
                </p>
              </div>
            )}

            {!loading && !migPending && rows.length > 0 && (
              <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <PanelStat
                  index={0}
                  icon={CalendarDays}
                  label="Registradas"
                  value={rows.length}
                  hint="Total no histórico"
                />
                <PanelStat
                  index={1}
                  icon={CalendarCheck}
                  label="Agendadas"
                  value={rows.filter((r) => r.status === "agendada").length}
                  hint="Aguardando atendimento"
                />
                <PanelStat
                  index={2}
                  icon={Users}
                  label="Realizadas"
                  value={rows.filter((r) => r.status === "realizada").length}
                  hint="Atendimentos concluídos"
                />
              </div>
            )}

            {/* Filter bar */}
            {!migPending && (
              <div className="mb-4 flex flex-wrap items-center gap-2" aria-label="Filtrar consultas">
                {(["todas", "agendada", "realizada", "cancelada"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={filter === s}
                    onClick={() => setFilter(s)}
                    className={cn(
                      "min-h-10 rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      filter === s
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground dark:border-white/15 dark:bg-[#20332b]",
                    )}
                  >
                    {s === "todas" ? "Todas" : CONSULTATION_STATUS_META[s].label}
                    {s !== "todas" && (
                      <span className="ml-1 opacity-70">
                        ({rows.filter((r) => r.status === s).length})
                      </span>
                    )}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSortAsc((v) => !v)}
                  aria-label="Ordenar por data"
                  title={sortAsc ? "Ordem crescente" : "Ordem decrescente"}
                  className="ml-auto flex min-h-10 items-center gap-1 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-white/15 dark:bg-[#20332b]"
                >
                  {sortAsc ? (
                    <ArrowUp size={13} aria-hidden="true" />
                  ) : (
                    <ArrowDown size={13} aria-hidden="true" />
                  )}
                  Data
                </button>
              </div>
            )}

            {loading && (
              <div className="flex justify-center py-16">
                <LeafLoader label="Carregando agenda…" />
              </div>
            )}

            {!loading && !migPending && filtered.length === 0 && (
              <PanelEmpty
                icon={CalendarDays}
                title={
                  rows.length === 0 ? "Nenhuma consulta registrada" : "Nenhuma consulta neste filtro"
                }
                description={
                  rows.length === 0
                    ? "Abra o perfil de um paciente para registrar a primeira consulta."
                    : "As outras consultas continuam disponíveis. Selecione Todas para ver o histórico completo."
                }
                action={
                  rows.length === 0 ? (
                    <Link to="/workspace/patients" className={PANEL_PRIMARY_BUTTON}>
                      Ir para pacientes <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setFilter("todas")}
                      className={PANEL_SECONDARY_BUTTON}
                    >
                      Ver todas as consultas
                    </button>
                  )
                }
              />
            )}

            {!loading && !migPending && filtered.length > 0 && (
              <div className={cn(PANEL_CARD, "divide-y divide-border/60 overflow-hidden dark:divide-white/10 motion-safe:animate-panel-rise")}>
                {filtered.map((r) => {
                  const meta = CONSULTATION_STATUS_META[r.status];
                  const typeLabel =
                    CONSULTATION_TYPE_LABELS[r.type as keyof typeof CONSULTATION_TYPE_LABELS] ??
                    r.type;
                  return (
                    <Link
                      key={r.id}
                      to={`/workspace/patients/${r.patient_id}?tab=consultas`}
                      className={cn("flex min-h-16 items-center gap-3 px-4 py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:gap-5 sm:px-6", PANEL_ROW_HOVER)}
                    >
                      <div className="w-16 shrink-0 border-r border-border/70 pr-3 text-left dark:border-white/15 sm:w-20">
                        <p className="text-xs font-semibold text-foreground leading-tight">
                          {new Date(r.consulted_at + "T12:00:00").toLocaleDateString("pt-BR", {
                            day: "2-digit",
                            month: "short",
                          })}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {new Date(r.consulted_at + "T12:00:00").getFullYear()}
                        </p>
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {r.patient_name}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[10px] font-semibold dark:border-border dark:bg-muted dark:text-foreground",
                              meta.cls,
                            )}
                          >
                            {meta.label}
                          </span>
                          <span className="text-xs text-muted-foreground">{typeLabel}</span>
                          {r.duration_min && (
                            <span className="text-[10px] text-muted-foreground">
                              {r.duration_min} min
                            </span>
                          )}
                        </div>
                      </div>

                      {r.notes && (
                        <p className="hidden sm:block text-xs text-muted-foreground truncate max-w-[200px]">
                          {r.notes}
                        </p>
                      )}
                    </Link>
                  );
                })}
              </div>
            )}

            {!loading && !migPending && rows.length > 0 && (
              <p className="text-xs text-muted-foreground text-right">
                {rows.length} consulta{rows.length !== 1 ? "s" : ""} no total ·{" "}
                {fmtDate(rows[0].consulted_at)} foi a mais recente
              </p>
            )}
          </>
        )}
      </div>
    </PanelPage>
  );
}
