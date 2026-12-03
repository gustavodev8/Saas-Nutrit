import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CalendarOff,
  CalendarPlus,
  CheckCircle2,
  Clock3,
  Loader2,
  Plus,
  UserX,
  X,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import {
  BOOKING_STATUS_CLS,
  BOOKING_STATUS_LABELS,
  fetchBlockedDates,
  fetchWorkspaceBookings,
  formatBRL,
  toggleBlockedDate,
  updateBookingStatus,
  type WorkspaceBooking,
} from "@/lib/workspaceBookings";

function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function fmtDate(d: string): string {
  return new Date(d + "T12:00:00").toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

type StatusAction = {
  label: string;
  next: WorkspaceBooking["status"];
  icon: typeof CheckCircle2;
  tone: "primary" | "muted" | "danger";
  confirm?: string;
};

function actionsFor(status: WorkspaceBooking["status"]): StatusAction[] {
  switch (status) {
    case "pending_payment":
      return [
        {
          label: "Cancelar",
          next: "cancelled",
          icon: XCircle,
          tone: "danger",
          confirm: "Cancelar esta reserva?",
        },
      ];
    case "paid":
      return [
        { label: "Confirmar", next: "confirmed", icon: CheckCircle2, tone: "primary" },
        {
          label: "Cancelar",
          next: "cancelled",
          icon: XCircle,
          tone: "danger",
          confirm: "Cancelar esta reserva?",
        },
      ];
    case "confirmed":
      return [
        { label: "Realizada", next: "completed", icon: CheckCircle2, tone: "primary" },
        { label: "Faltou", next: "no_show", icon: UserX, tone: "muted" },
        {
          label: "Cancelar",
          next: "cancelled",
          icon: XCircle,
          tone: "danger",
          confirm: "Cancelar esta reserva?",
        },
      ];
    default:
      return [];
  }
}

function StatusBadge({ status }: { status: WorkspaceBooking["status"] }) {
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[11px] font-semibold dark:border-border dark:bg-muted dark:text-foreground",
        BOOKING_STATUS_CLS[status],
      )}
    >
      {BOOKING_STATUS_LABELS[status] ?? status}
    </span>
  );
}

function BookingRow({
  booking,
  busy,
  onAction,
}: {
  booking: WorkspaceBooking;
  busy: boolean;
  onAction: (next: WorkspaceBooking["status"], confirmMsg?: string) => void;
}) {
  const actions = actionsFor(booking.status);
  return (
    <div className="flex flex-col gap-3 bg-card px-4 py-3.5 sm:flex-row sm:items-center sm:gap-5">
      <div className="w-16 shrink-0 sm:border-r sm:border-border sm:pr-3">
        <p className="text-sm font-semibold leading-tight text-foreground">
          {new Date(booking.booking_date + "T12:00:00").toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "short",
          })}
        </p>
        <p className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
          <Clock3 size={11} aria-hidden="true" />
          {booking.booking_time.slice(0, 5)}
        </p>
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">{booking.patient_name}</p>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
          <StatusBadge status={booking.status} />
          <span className="text-xs text-muted-foreground">{booking.service_duration_min} min</span>
          {booking.total_amount_cents > 0 && (
            <span className="text-xs text-muted-foreground">
              {formatBRL(booking.total_amount_cents)}
            </span>
          )}
          {booking.patient_phone && (
            <span className="truncate text-xs text-muted-foreground">{booking.patient_phone}</span>
          )}
        </div>
      </div>

      {actions.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 sm:shrink-0">
          {busy ? (
            <span className="inline-flex items-center gap-1.5 px-2 text-xs text-muted-foreground">
              <Loader2 size={13} className="animate-spin" aria-hidden="true" />
              Salvando…
            </span>
          ) : (
            actions.map((a) => (
              <Button
                key={a.next}
                type="button"
                size="sm"
                variant={a.tone === "primary" ? "default" : "outline"}
                className={cn(
                  "h-8 text-xs",
                  a.tone === "primary" && "bg-primary hover:bg-primary/90 text-primary-foreground",
                  a.tone === "danger" &&
                    "border-destructive/30 text-destructive hover:bg-destructive/5",
                )}
                onClick={() => onAction(a.next, a.confirm)}
              >
                <a.icon size={13} aria-hidden="true" />
                {a.label}
              </Button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export function WorkspaceReservationsPanel({ workspaceId }: { workspaceId: string }) {
  const { toast } = useToast();
  const [bookings, setBookings] = useState<WorkspaceBooking[]>([]);
  const [blocked, setBlocked] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [newBlockDate, setNewBlockDate] = useState("");
  const [blockBusy, setBlockBusy] = useState(false);
  const [pendingAction, setPendingAction] = useState<{
    id: string;
    next: WorkspaceBooking["status"];
    msg: string;
  } | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [b, bd] = await Promise.all([
        fetchWorkspaceBookings(workspaceId),
        fetchBlockedDates(workspaceId),
      ]);
      setBookings(b);
      setBlocked([...bd].sort());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Não foi possível carregar as reservas.");
    } finally {
      setLoading(false);
    }
  }, [workspaceId]);

  useEffect(() => {
    void load();
  }, [load]);

  const today = todayIso();
  const { upcoming, past } = useMemo(() => {
    const up: WorkspaceBooking[] = [];
    const pa: WorkspaceBooking[] = [];
    for (const b of bookings) (b.booking_date >= today ? up : pa).push(b);
    up.sort((a, b) =>
      (a.booking_date + a.booking_time).localeCompare(b.booking_date + b.booking_time),
    );
    pa.sort((a, b) =>
      (b.booking_date + b.booking_time).localeCompare(a.booking_date + a.booking_time),
    );
    return { upcoming: up, past: pa };
  }, [bookings, today]);

  const handleAction = async (
    id: string,
    next: WorkspaceBooking["status"],
    confirmMsg?: string,
  ) => {
    if (confirmMsg) {
      setPendingAction({ id, next, msg: confirmMsg });
      return;
    }
    setBusyId(id);
    try {
      await updateBookingStatus(id, workspaceId, next);
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: next } : b)));
      toast({ title: `Reserva atualizada: ${BOOKING_STATUS_LABELS[next]}` });
    } catch (e) {
      toast({
        title: "Erro ao atualizar reserva",
        description: e instanceof Error ? e.message : undefined,
        variant: "destructive",
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleAddBlock = async () => {
    if (!newBlockDate || newBlockDate < today) {
      toast({ title: "Escolha uma data futura", variant: "destructive" });
      return;
    }
    if (blocked.includes(newBlockDate)) {
      setNewBlockDate("");
      return;
    }
    setBlockBusy(true);
    try {
      await toggleBlockedDate(workspaceId, newBlockDate);
      setBlocked((prev) => [...prev, newBlockDate].sort());
      setNewBlockDate("");
    } catch (e) {
      toast({
        title: "Erro ao bloquear data",
        description: e instanceof Error ? e.message : undefined,
        variant: "destructive",
      });
    } finally {
      setBlockBusy(false);
    }
  };

  const handleRemoveBlock = async (date: string) => {
    setBlockBusy(true);
    try {
      await toggleBlockedDate(workspaceId, date);
      setBlocked((prev) => prev.filter((d) => d !== date));
    } catch (e) {
      toast({
        title: "Erro ao desbloquear data",
        description: e instanceof Error ? e.message : undefined,
        variant: "destructive",
      });
    } finally {
      setBlockBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 size={20} className="animate-spin text-muted-foreground" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <div
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/[0.03] p-4 text-sm text-destructive"
        >
          {error}
        </div>
      )}

      {/* Reservations */}
      {bookings.length === 0 && !error ? (
        <div className="flex min-h-[260px] flex-col items-start justify-center gap-3 rounded-md border border-dashed border-border py-10 px-6">
          <span className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 text-primary">
            <CalendarPlus size={23} aria-hidden="true" />
          </span>
          <div className="max-w-lg">
            <h2 className="text-lg font-semibold text-foreground">Nenhuma reserva ainda</h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Quando um paciente agendar pelo seu link de agendamento online, a reserva aparece aqui
              para você confirmar ou gerenciar.
            </p>
          </div>
        </div>
      ) : (
        <>
          {upcoming.length > 0 && (
            <section aria-labelledby="reservas-proximas" className="space-y-2">
              <h2 id="reservas-proximas" className="text-sm font-semibold text-foreground">
                Próximas ({upcoming.length})
              </h2>
              <div className="overflow-hidden rounded-md border border-border divide-y divide-border">
                {upcoming.map((b) => (
                  <BookingRow
                    key={b.id}
                    booking={b}
                    busy={busyId === b.id}
                    onAction={(next, confirmMsg) => void handleAction(b.id, next, confirmMsg)}
                  />
                ))}
              </div>
            </section>
          )}

          {past.length > 0 && (
            <section aria-labelledby="reservas-anteriores" className="space-y-2">
              <h2 id="reservas-anteriores" className="text-sm font-semibold text-muted-foreground">
                Anteriores ({past.length})
              </h2>
              <div className="overflow-hidden rounded-md border border-border divide-y divide-border opacity-90">
                {past.map((b) => (
                  <BookingRow
                    key={b.id}
                    booking={b}
                    busy={busyId === b.id}
                    onAction={(next, confirmMsg) => void handleAction(b.id, next, confirmMsg)}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* Blocked dates (folgas) */}
      <section
        aria-labelledby="folgas-title"
        className="space-y-3 rounded-xl border border-border bg-card p-5"
      >
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-primary/10 p-1.5">
            <CalendarOff size={16} className="text-primary" aria-hidden="true" />
          </span>
          <h2 id="folgas-title" className="text-sm font-semibold text-foreground">
            Datas bloqueadas (folgas)
          </h2>
        </div>
        <p className="text-xs text-muted-foreground">
          Bloqueie feriados ou folgas: os pacientes não conseguem reservar nessas datas no
          agendamento online.
        </p>

        <div className="flex flex-wrap items-end gap-2">
          <div className="space-y-1">
            <label htmlFor="block-date" className="text-xs text-muted-foreground">
              Data
            </label>
            <Input
              id="block-date"
              type="date"
              min={today}
              value={newBlockDate}
              onChange={(e) => setNewBlockDate(e.target.value)}
              className="h-9 w-[11rem]"
            />
          </div>
          <Button
            type="button"
            size="sm"
            className="h-9 bg-primary hover:bg-primary/90 text-primary-foreground"
            disabled={!newBlockDate || blockBusy}
            onClick={() => void handleAddBlock()}
          >
            {blockBusy ? (
              <Loader2 size={13} className="animate-spin" aria-hidden="true" />
            ) : (
              <Plus size={13} aria-hidden="true" />
            )}
            Bloquear data
          </Button>
        </div>

        {blocked.length > 0 ? (
          <ul className="flex flex-wrap gap-2 pt-1">
            {blocked.map((d) => (
              <li
                key={d}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 py-1 pl-3 pr-1.5 text-xs text-foreground"
              >
                {fmtDate(d)}
                <button
                  type="button"
                  aria-label={`Desbloquear ${fmtDate(d)}`}
                  disabled={blockBusy}
                  onClick={() => void handleRemoveBlock(d)}
                  className="flex h-5 w-5 items-center justify-center rounded-full text-muted-foreground hover:bg-background hover:text-destructive disabled:opacity-50"
                >
                  <X size={13} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-muted-foreground">Nenhuma data bloqueada.</p>
        )}
      </section>

      <AlertDialog
        open={pendingAction !== null}
        onOpenChange={(open) => {
          if (!open) setPendingAction(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{pendingAction?.msg ?? "Confirmar ação?"}</AlertDialogTitle>
            <AlertDialogDescription>Essa ação não pode ser desfeita.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (pendingAction) {
                  void handleAction(pendingAction.id, pendingAction.next);
                  setPendingAction(null);
                }
              }}
            >
              Confirmar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
