import { useState } from "react";
import { FileText, Loader2, Mail, Send, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget && !sending) onClose(); }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-background shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-border bg-[#166b50]/5 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#166b50] text-white">
              <Mail size={16} />
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">Enviar por e-mail</h2>
              <p className="text-xs text-muted-foreground">O PDF é anexado automaticamente.</p>
            </div>
          </div>
          <button
            type="button" onClick={onClose} disabled={sending}
            className="rounded-full border border-border p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40"
            aria-label="Fechar"
          >
            <X size={16} />
          </button>
        </div>

        <div className="space-y-4 px-5 py-5">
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
              id="wem-body" rows={7} value={body} onChange={(e) => setBody(e.target.value)} disabled={sending}
              className="w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
            />
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-dashed border-border bg-muted/20 px-3 py-2.5">
            <FileText size={16} className="shrink-0 text-[#166b50]" />
            <span className="truncate text-sm text-foreground">{filename}</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-border bg-muted/20 px-5 py-3.5">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={sending}>Cancelar</Button>
          <Button
            type="button" size="sm" onClick={handleSend} disabled={!canSend}
            className="bg-[#166b50] hover:bg-[#145e45] text-white"
          >
            {sending ? <><Loader2 size={14} className="animate-spin" />Enviando…</> : <><Send size={14} />Enviar</>}
          </Button>
        </div>
      </div>
    </div>
  );
}
