import { CalendarClock, Loader2, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { Booking } from "@/lib/supabase";

/**
 * Classes do painel do diálogo.
 *
 * Reproduzem as mesmas regras visuais que o modal usava antes da migração
 * para o `Dialog` do Radix (centralizado em todas as larguras). Os
 * utilitários extras neutralizam o `DialogContent` padrão do shadcn (grade,
 * padding, sombras, cantos e animação de zoom/slide) para que a troca seja
 * apenas de casca de acessibilidade.
 */
const CONTENT_CLASS =
  "fixed left-1/2 top-1/2 z-50 flex w-full max-w-md max-h-[90dvh] -translate-x-1/2 -translate-y-1/2 flex-col gap-0 rounded-2xl border border-border bg-background p-0 shadow-2xl focus:outline-none sm:rounded-t-2xl sm:rounded-b-2xl " +
  "data-[state=open]:animate-in data-[state=closed]:animate-out " +
  "data-[state=open]:[--tw-enter-translate-x:0px] data-[state=open]:[--tw-enter-translate-y:0px] data-[state=open]:[--tw-enter-scale:1] " +
  "data-[state=closed]:[--tw-exit-translate-x:0px] data-[state=closed]:[--tw-exit-translate-y:0px] data-[state=closed]:[--tw-exit-scale:1] " +
  "[&>button:last-child]:[display:none]";

/** Botão de fechar no canto superior direito (substitui o do shadcn). */
const CLOSE_BUTTON_CLASS =
  "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none";

const formatDate = (date: string) =>
  new Date(date + "T12:00:00").toLocaleDateString("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

interface RescheduleBookingModalProps {
  booking: Booking | null;
  newDate: string;
  setNewDate: (value: string) => void;
  newTime: string;
  setNewTime: (value: string) => void;
  message: string;
  setMessage: (value: string) => void;
  rescheduling: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export const RescheduleBookingModal = ({
  booking,
  newDate,
  setNewDate,
  newTime,
  setNewTime,
  message,
  setMessage,
  rescheduling,
  onClose,
  onSubmit,
}: RescheduleBookingModalProps) => {
  if (!booking) return null;

  return (
    <Dialog
      open
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      {/*
        O Radix 1.1.x não emite `aria-modal` (só `role="dialog"`,
        `aria-labelledby` e `aria-describedby`), então o atributo é declarado
        aqui para garantir a semântica modal esperada.
      */}
      <DialogContent aria-modal="true" className={CONTENT_CLASS}>
        <DialogClose className={CLOSE_BUTTON_CLASS}>
          <X className="h-4 w-4" />
          <span className="sr-only">Fechar</span>
        </DialogClose>
        <div className="bg-card rounded-lg border border-border shadow-2xl w-full max-w-md">
          <DialogHeader className="flex-row items-center justify-between px-6 py-4 border-b border-border space-y-0 text-left">
            <div className="flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-primary" />
              <DialogTitle className="font-semibold text-sm leading-normal tracking-normal">
                Realocar consulta
              </DialogTitle>
            </div>
            <DialogDescription className="sr-only">
              Escolha a nova data e o novo horário da consulta do paciente.
            </DialogDescription>
            <button
              onClick={onClose}
              aria-label="Fechar"
              className="w-7 h-7 rounded hover:bg-muted flex items-center justify-center text-muted-foreground transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </DialogHeader>

        <div className="px-6 py-3 bg-muted/20 border-b border-border">
          <p className="text-sm font-medium text-foreground">{booking.client_name}</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {booking.plan_name} · {booking.client_email}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Atual:{" "}
            <span className="font-medium text-foreground">
              {formatDate(booking.appointment_date)} às{" "}
              {(booking.appointment_time || "").substring(0, 5)}
            </span>
          </p>
        </div>

        <div className="px-6 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">Nova data</label>
              <input
                type="date"
                value={newDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={(event) => setNewDate(event.target.value)}
                className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary/40"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">Novo horário</label>
              <input
                type="time"
                value={newTime}
                onChange={(event) => setNewTime(event.target.value)}
                className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary/40"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-muted-foreground">
              Mensagem ao paciente <span className="opacity-50">(opcional)</span>
            </label>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows={3}
              placeholder="Ex: Precisamos reagendar devido a um imprevisto..."
              className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary/40 placeholder:text-muted-foreground/40"
            />
          </div>

          <p className="text-xs text-muted-foreground bg-muted/30 border border-border/50 rounded-md px-3 py-2">
            Um email será enviado automaticamente ao paciente.
          </p>
        </div>

        <DialogFooter className="flex-row gap-2 px-6 pb-5 sm:justify-start sm:space-x-0">
          <Button
            variant="outline"
            className="flex-1 rounded-md"
            onClick={onClose}
            disabled={rescheduling}
          >
            Cancelar
          </Button>
          <Button
            className="flex-1 rounded-md gap-2"
            onClick={onSubmit}
            disabled={rescheduling || !newDate || !newTime}
          >
            {rescheduling ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <CalendarClock className="h-4 w-4" />
            )}
            Confirmar
          </Button>
        </DialogFooter>
      </div>
      </DialogContent>
    </Dialog>
  );
};
