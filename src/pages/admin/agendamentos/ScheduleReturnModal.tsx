import { CalendarPlus, Loader2, X } from "lucide-react";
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
import { CITIES } from "./bookingDateUtils";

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

interface ScheduleReturnModalProps {
  booking: Booking | null;
  saving: boolean;
  returnType: "online" | "presencial";
  setReturnType: (value: "online" | "presencial") => void;
  returnCity: string;
  setReturnCity: (value: string) => void;
  loadingReturnSlots: boolean;
  availableDates: string[];
  selectedDate: string;
  selectedTime: string;
  bookedTimes: string[];
  getTimesForDate: (date: string, type: "online" | "presencial") => string[];
  onSelectDate: (date: string, type: "online" | "presencial") => void;
  setSelectedTime: (value: string) => void;
  resetReturnSelection: () => void;
  onClose: () => void;
  onSubmit: () => void;
}

export const ScheduleReturnModal = ({
  booking,
  saving,
  returnType,
  setReturnType,
  returnCity,
  setReturnCity,
  loadingReturnSlots,
  availableDates,
  selectedDate,
  selectedTime,
  bookedTimes,
  getTimesForDate,
  onSelectDate,
  setSelectedTime,
  resetReturnSelection,
  onClose,
  onSubmit,
}: ScheduleReturnModalProps) => {
  if (!booking) return null;

  const times = selectedDate ? getTimesForDate(selectedDate, returnType) : [];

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
              <CalendarPlus className="h-4 w-4 text-primary" />
              <DialogTitle className="font-semibold text-sm leading-normal tracking-normal">
                Agendar próximo retorno
              </DialogTitle>
            </div>
            <DialogDescription className="sr-only">
              Escolha a data e o horário do próximo retorno do paciente.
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
            Próxima sessão: {(booking.session_number ?? 1) + 1}/{booking.total_sessions ?? 1}
          </p>
        </div>

        <div className="px-6 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {(["online", "presencial"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setReturnType(type);
                  resetReturnSelection();
                }}
                className={`h-9 rounded-lg border text-xs font-medium transition-all ${
                  returnType === type
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/30"
                }`}
              >
                {type === "online" ? "Online" : "Presencial"}
              </button>
            ))}
          </div>

          {returnType === "presencial" && (
            <select
              value={returnCity}
              onChange={(e) => {
                setReturnCity(e.target.value);
                resetReturnSelection();
              }}
              className="w-full h-9 px-3 rounded-md border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary/40"
            >
              {CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          )}

          {!loadingReturnSlots && availableDates.length === 0 && (
            <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
              Não existe disponibilidade cadastrada para essa modalidade
              {returnType === "presencial" ? ` em ${returnCity}` : ""}.
            </p>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">Data</label>
              <select
                value={selectedDate}
                onChange={(e) => onSelectDate(e.target.value, returnType)}
                className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary/40"
                disabled={loadingReturnSlots}
              >
                <option value="">Selecione</option>
                {availableDates.map((date) => (
                  <option key={date} value={date}>
                    {new Date(date + "T12:00:00").toLocaleDateString("pt-BR", {
                      weekday: "short",
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">Horário</label>
              <select
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                disabled={!selectedDate || loadingReturnSlots}
                className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 disabled:opacity-50"
              >
                <option value="">Selecione</option>
                {times.map((time) => (
                  <option key={time} value={time} disabled={bookedTimes.includes(time)}>
                    {time}
                    {bookedTimes.includes(time) ? " — ocupado" : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {selectedDate && times.length === 0 && (
            <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
              Não há horários cadastrados para essa data e modalidade.
            </p>
          )}

          <p className="text-xs text-muted-foreground bg-muted/30 border border-border/50 rounded-md px-3 py-2">
            O retorno será criado como consulta confirmada e manterá o mesmo status de pagamento do
            plano.
          </p>
        </div>

        <DialogFooter className="flex-row gap-2 px-6 pb-5 sm:justify-start sm:space-x-0">
          <Button
            variant="outline"
            className="flex-1 rounded-md"
            onClick={onClose}
            disabled={saving}
          >
            Cancelar
          </Button>
          <Button
            className="flex-1 rounded-md gap-2"
            onClick={onSubmit}
            disabled={saving || !selectedDate || !selectedTime}
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <CalendarPlus className="h-4 w-4" />
            )}
            Agendar
          </Button>
        </DialogFooter>
      </div>
      </DialogContent>
    </Dialog>
  );
};
