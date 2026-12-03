import { ArrowRight, CalendarCheck, FileText, Paperclip, Pencil, Trash2, X } from "lucide-react";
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
import type { ConsultationRecord } from "@/lib/supabase";

/**
 * Classes do painel do diálogo.
 *
 * Reproduzem as mesmas regras visuais que o modal usava antes da migração
 * para o `Dialog` do Radix (bottom-sheet no mobile, centralizado no desktop).
 * Os utilitários extras neutralizam o `DialogContent` padrão do shadcn
 * (grade, padding, sombras, cantos e animação de zoom/slide) para que a
 * troca seja apenas de casca de acessibilidade.
 */
const CONTENT_CLASS =
  "fixed inset-x-0 bottom-0 left-0 top-auto z-50 flex w-full max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-t-2xl border border-border bg-background p-0 shadow-2xl focus:outline-none sm:rounded-t-2xl sm:rounded-b-none md:bottom-auto md:left-1/2 md:top-1/2 md:max-h-[90dvh] md:w-auto md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-2xl md:max-w-lg " +
  "data-[state=open]:animate-in data-[state=closed]:animate-out " +
  "data-[state=open]:[--tw-enter-translate-x:0px] data-[state=open]:[--tw-enter-translate-y:0px] data-[state=open]:[--tw-enter-scale:1] " +
  "data-[state=closed]:[--tw-exit-translate-x:0px] data-[state=closed]:[--tw-exit-translate-y:0px] data-[state=closed]:[--tw-exit-scale:1] " +
  "[&>button:last-child]:[display:none]";

/** Botão de fechar no canto superior direito (substitui o do shadcn). */
const CLOSE_BUTTON_CLASS =
  "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none";

interface RecordDetailModalProps {
  record: ConsultationRecord | null;
  onClose: () => void;
  onEdit: (record: ConsultationRecord) => void;
  onDeleteRequest: (recordId: number) => void;
}

const getSessionLabel = (record: ConsultationRecord) => {
  if (record.session_number === 1) return "Consulta inicial";
  if (record.session_number) return `Retorno ${record.session_number - 1}`;
  return "Consulta";
};

export const RecordDetailModal = ({
  record,
  onClose,
  onEdit,
  onDeleteRequest,
}: RecordDetailModalProps) => {
  if (!record) return null;

  const sessionLabel = getSessionLabel(record);
  const isEmpty =
    !record.notes &&
    !record.next_steps &&
    !record.next_return_date &&
    (!record.files || record.files.length === 0) &&
    !record.weight &&
    !record.height;

  const editRecord = () => {
    onClose();
    setTimeout(() => onEdit(record), 80);
  };

  const requestDelete = () => {
    if (!record.id) return;
    onClose();
    setTimeout(() => onDeleteRequest(record.id!), 80);
  };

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
        <div
          className="bg-background rounded-t-2xl md:rounded-2xl shadow-2xl w-full md:max-w-lg flex flex-col max-h-[92svh] md:max-h-[88vh] overflow-hidden"
          onClick={(event) => event.stopPropagation()}
        >
          <DialogHeader className="flex-row items-center gap-3 px-5 py-4 border-b border-border shrink-0 space-y-0 text-left">
            <DialogTitle className="sr-only">Detalhe do prontuário</DialogTitle>
            <DialogDescription className="sr-only">
              Consulte as informações registradas na sessão do paciente.
            </DialogDescription>
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <FileText className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-foreground">{sessionLabel}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {record.client_name && (
                  <>
                    <span className="font-medium text-foreground/80">{record.client_name}</span>
                    <span className="mx-1.5 opacity-30">·</span>
                  </>
                )}
                {record.created_at &&
                  new Date(record.created_at).toLocaleDateString("pt-BR", {
                    weekday: "long",
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={editRecord}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                title="Editar"
                aria-label="Editar"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={requestDelete}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-red-500 hover:bg-red-50 transition-colors"
                title="Excluir"
                aria-label="Excluir"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={onClose}
                aria-label="Fechar"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors ml-1"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </DialogHeader>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {record.notes && (
            <div className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">
                Observações da consulta
              </p>
              <p className="text-sm text-foreground/85 leading-relaxed whitespace-pre-wrap">
                {record.notes}
              </p>
            </div>
          )}

          {record.next_steps && (
            <div className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">
                Próximos passos
              </p>
              <div className="border-l-2 border-primary/30 pl-3">
                <p className="text-sm text-foreground/85 leading-relaxed whitespace-pre-wrap">
                  {record.next_steps}
                </p>
              </div>
            </div>
          )}

          {record.next_return_date && (
            <div className="flex items-center gap-2.5 px-3.5 py-3 rounded-lg bg-primary/5 border border-primary/20">
              <CalendarCheck className="h-4 w-4 text-primary shrink-0" />
              <div>
                <p className="text-[10px] text-primary/60 font-medium">Próximo retorno agendado</p>
                <p className="text-sm font-semibold text-primary mt-0.5">
                  {new Date(record.next_return_date + "T12:00:00").toLocaleDateString("pt-BR", {
                    weekday: "long",
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          )}

          {record.files && record.files.length > 0 && (
            <div className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">
                Arquivos{" "}
                <span className="normal-case font-normal tracking-normal text-muted-foreground/30">
                  ({record.files.length})
                </span>
              </p>
              <div className="flex flex-col gap-1.5">
                {record.files.map((file, index) => (
                  <a
                    key={`${file.url}-${index}`}
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-muted/50 hover:bg-muted border border-border/50 hover:border-border text-sm text-foreground/80 hover:text-foreground transition-all group/file"
                  >
                    <Paperclip className="h-3.5 w-3.5 text-muted-foreground/50 shrink-0 group-hover/file:text-primary transition-colors" />
                    <span className="flex-1 truncate font-medium">{file.name}</span>
                    <ArrowRight className="h-3 w-3 text-muted-foreground/30 shrink-0 group-hover/file:text-primary transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {isEmpty && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <FileText className="h-8 w-8 text-muted-foreground/20 mb-3" />
              <p className="text-sm text-muted-foreground">
                Nenhuma informação registrada neste prontuário.
              </p>
            </div>
          )}
        </div>

        <DialogFooter className="flex-col gap-0 px-5 py-4 border-t border-border shrink-0 sm:justify-start sm:space-x-0">
          <Button className="w-full h-9 rounded-lg text-sm gap-2" onClick={editRecord}>
            <Pencil className="h-3.5 w-3.5" />
            Editar prontuário
          </Button>
        </DialogFooter>
      </div>
      </DialogContent>
    </Dialog>
  );
};
