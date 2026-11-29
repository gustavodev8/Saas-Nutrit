import { workspaceSupabase } from "./workspaceSupabase";

export interface WorkspaceMaterialAttachment {
  filename: string;
  /** Conteúdo do arquivo em base64 (sem o prefixo data:). */
  content: string;
}

export interface SendWorkspaceMaterialInput {
  workspaceId: string;
  patientId: number;
  to: string;
  subject: string;
  body: string;
  clientName?: string | null;
  attachments: WorkspaceMaterialAttachment[];
}

/** Base64 de um jsPDF (sem o prefixo data:...;base64,). */
export function pdfToBase64(doc: { output: (type: "datauristring") => string }): string {
  return doc.output("datauristring").split(",")[1] ?? "";
}

/**
 * Envia material clínico (PDF) por e-mail ao paciente, via Edge Function
 * `send-workspace-material` (autoriza por membro ativo do workspace e exige que
 * o destinatário seja o e-mail do paciente cadastrado).
 */
export async function sendWorkspaceMaterial(input: SendWorkspaceMaterialInput): Promise<void> {
  const { data, error } = await workspaceSupabase.functions.invoke("send-workspace-material", {
    body: {
      workspace_id: input.workspaceId,
      patient_id: input.patientId,
      to: input.to.trim(),
      subject: input.subject,
      body: input.body,
      client_name: input.clientName ?? undefined,
      attachments: input.attachments,
    },
  });

  if (error) {
    let message = error.message;
    const context = (error as { context?: Response }).context;
    if (context && typeof context.json === "function") {
      try {
        const payload = await context.json();
        if (payload?.error) message = payload.error as string;
      } catch {
        /* mantém a mensagem padrão */
      }
    }
    throw new Error(message || "Falha ao enviar o e-mail.");
  }

  if (!(data as { success?: boolean } | null)?.success) {
    throw new Error((data as { error?: string } | null)?.error ?? "Falha ao enviar o e-mail.");
  }
}
