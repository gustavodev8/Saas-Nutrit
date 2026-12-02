import { useState } from "react";
import { FileText, Loader2, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { sendWorkspaceMaterial, type WorkspaceMaterialAttachment } from "@/lib/workspaceMaterialEmail";

interface Props {
  workspaceId: string;
  patientId: number;
  patientName: string;
  patientEmail: string | null;
  /** Nome do arquivo anexado (ex.: "plano-alimentar-ana.pdf"). */
  filename: string;
  defaultSubject: string;
  defaultBody: string;
  /** Gera o conteúdo do anexo (base64, sem prefixo) no momento do envio. */
  buildAttachmentBase64: () => Promise<string>;
  onClose: () => void;
}

export function WorkspaceEmailMaterialModal({
  workspaceId,
  patientId,
  patientName,
  patientEmail,
  filename,
  defaultSubject,
  defaultBody,
  buildAttachmentBase64,
  onClose,
}: Props) {
  const [subject, setSubject] = useState(defaultSubject);
  const [body, setBody] = useState(defaultBody);
  const [sending, setSending] = useState(false);

  const to = patientEmail?.trim() ?? "";
  const canSend = Boolean(to) && subject.trim().length > 0 && body.trim().length > 0 && !sending;

  const handleSend = async () => {
    if (!to) {
      toast.error("Este paciente não tem e-mail cadastrado. Adicione no cadastro do paciente.");
      return;
    }
    setSending(true);
    try {
      const content = await buildAttachmentBase64();
      if (!content) throw new Error("Não foi possível gerar o PDF.");
      const attachments: WorkspaceMaterialAttachment[] = [{ filename, content }];
      await sendWorkspaceMaterial({
        workspaceId,
        patientId,
        to,
        subject: subject.trim(),
        body,
        clientName: patientName,
        attachments,
      });
      toast.success("E-mail enviado ao paciente!");
      onClose();
    } catch (e) {
      toast.error(`Erro ao enviar: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setSending(false);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => { if (!open && !sending) onClose(); }}>
      <DialogContent
        className="flex max-h-[88dvh] w-[min(92vw,34rem)] flex-col gap-0 overflow-hidden rounded-2xl p-0"
        onInteractOutside={(e) => { if (sending) e.preventDefault(); }}
        onEscapeKeyDown={(e) => { if (sending) e.preventDefault(); }}
      >
        <DialogHeader className="shrink-0 space-y-1 border-b border-border px-5 py-4 text-left sm:px-6">
          <DialogTitle className="flex items-center gap-2.5 text-base">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Mail size={16} aria-hidden="true" />
            </span>
            Enviar por e-mail
          </DialogTitle>
          <DialogDescription>Anexamos o PDF automaticamente ao enviar.</DialogDescription>
        </DialogHeader>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="space-y-1.5">
            <Label htmlFor="wem-to">Para</Label>
            <Input id="wem-to" value={to} readOnly disabled className="bg-muted/40" />
            {to
              ? <p className="text-xs text-muted-foreground">E-mail do paciente <strong>{patientName}</strong> (cadastro).</p>
              : <p className="text-xs text-destructive">Paciente sem e-mail cadastrado. Adicione no cadastro do paciente para enviar.</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="wem-subject">Assunto</Label>
            <Input id="wem-subject" value={subject} onChange={(e) => setSubject(e.target.value)} disabled={sending} maxLength={180} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="wem-body">Mensagem</Label>
            <textarea
              id="wem-body" rows={6} value={body} onChange={(e) => setBody(e.target.value)} disabled={sending}
              className="min-h-[120px] w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
            />
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-dashed border-border bg-muted/20 px-3 py-2.5">
            <FileText size={16} className="shrink-0 text-primary" aria-hidden="true" />
            <span className="truncate text-sm text-foreground">{filename}</span>
          </div>
        </div>

        <DialogFooter className="shrink-0 gap-2 border-t border-border bg-muted/20 px-5 py-3.5 sm:px-6">
          <Button type="button" variant="outline" size="sm" onClick={() => { if (!sending) onClose(); }} disabled={sending}>
            Cancelar
          </Button>
          <Button
            type="button" size="sm" onClick={handleSend} disabled={!canSend}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {sending ? <><Loader2 size={14} className="animate-spin" />Enviando…</> : <><Send size={14} />Enviar</>}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
