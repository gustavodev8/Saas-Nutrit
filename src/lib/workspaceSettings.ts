import { workspaceSupabase } from "./workspaceSupabase";

export interface WorkspaceInfo {
  id: string;
  name: string;
  created_at: string;
  display_name: string | null;
  crn: string | null;
  specialty: string | null;
  bio: string | null;
  portal_accent: string | null;
  portal_welcome_msg: string | null;
  portal_tabs: string[];
  signature_path: string | null;
}

export const WORKSPACE_SIGNATURE_BUCKET = "workspace-signatures";
const SIGNATURE_ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp"];
const SIGNATURE_ALLOWED_EXTS: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
};
const SIGNATURE_MAX_BYTES = 2 * 1024 * 1024; // 2 MB
/** Validade da URL assinada da assinatura (1h — gerada no load da tela). */
export const WORKSPACE_SIGNATURE_SIGNED_TTL = 3600;

export interface WorkspaceProfileInput {
  display_name: string;
  crn: string;
  specialty: string;
  bio: string;
}

export interface WorkspacePortalInput {
  portal_accent: string;
  portal_welcome_msg: string;
  portal_tabs: string[];
}

export const ALL_PORTAL_TABS = [
  { key: "plano",      label: "Plano alimentar" },
  { key: "treinos",    label: "Treinos" },
  { key: "consultas",  label: "Consultas" },
  { key: "documentos", label: "Documentos" },
] as const;

export interface WorkspaceMemberInfo {
  user_id: string;
  email: string;
  role: "owner" | "nutritionist" | "assistant";
  status: "invited" | "active" | "suspended";
  created_at: string;
}

export async function fetchWorkspaceInfo(workspaceId: string): Promise<WorkspaceInfo> {
  const { data, error } = await workspaceSupabase
    .from("workspaces")
    .select("id, name, created_at, display_name, crn, specialty, bio, portal_accent, portal_welcome_msg, portal_tabs, signature_path")
    .eq("id", workspaceId)
    .single();
  if (error) throw new Error(error.message);
  const raw = data as Record<string, unknown>;
  return {
    ...raw,
    portal_tabs: Array.isArray(raw.portal_tabs)
      ? (raw.portal_tabs as string[])
      : ["plano", "treinos", "consultas", "documentos"],
    signature_path: (raw.signature_path as string | null) ?? null,
  } as WorkspaceInfo;
}

/**
 * Faz upload da imagem de assinatura do profissional (bucket privado), registra o
 * path via RPC e remove a assinatura anterior. Retorna o novo path salvo.
 * Apenas owners passam na policy/RPC.
 */
export async function uploadWorkspaceSignature(
  workspaceId: string,
  file: File,
  previousPath?: string | null,
): Promise<string> {
  if (!SIGNATURE_ALLOWED_TYPES.includes(file.type)) {
    throw new Error("Use uma imagem PNG, JPG ou WebP.");
  }
  if (file.size > SIGNATURE_MAX_BYTES) {
    throw new Error("A assinatura deve ter no máximo 2 MB.");
  }
  const ext = SIGNATURE_ALLOWED_EXTS[file.type];
  const path = `signatures/${workspaceId}/${crypto.randomUUID()}.${ext}`;

  const { error: uploadError } = await workspaceSupabase.storage
    .from(WORKSPACE_SIGNATURE_BUCKET)
    .upload(path, file, { upsert: false, contentType: file.type });
  if (uploadError) throw new Error(uploadError.message);

  const { error: rpcError } = await workspaceSupabase.rpc("set_workspace_signature", {
    p_workspace_id: workspaceId,
    p_path: path,
  });
  if (rpcError) {
    // Reverte o objeto orfão se o registro falhar.
    await workspaceSupabase.storage.from(WORKSPACE_SIGNATURE_BUCKET).remove([path]).catch(() => {});
    throw new Error(rpcError.message);
  }

  if (previousPath && previousPath !== path) {
    await workspaceSupabase.storage.from(WORKSPACE_SIGNATURE_BUCKET).remove([previousPath]).catch(() => {});
  }
  return path;
}

/** Remove a assinatura do workspace (registro + objeto). */
export async function removeWorkspaceSignature(
  workspaceId: string,
  currentPath?: string | null,
): Promise<void> {
  const { error } = await workspaceSupabase.rpc("set_workspace_signature", {
    p_workspace_id: workspaceId,
    p_path: null,
  });
  if (error) throw new Error(error.message);
  if (currentPath) {
    await workspaceSupabase.storage.from(WORKSPACE_SIGNATURE_BUCKET).remove([currentPath]).catch(() => {});
  }
}

/** Gera uma URL assinada temporária para exibir/embutir a assinatura. */
export async function getWorkspaceSignatureUrl(
  path: string,
  expiresIn: number = WORKSPACE_SIGNATURE_SIGNED_TTL,
): Promise<string | null> {
  const { data, error } = await workspaceSupabase.storage
    .from(WORKSPACE_SIGNATURE_BUCKET)
    .createSignedUrl(path, expiresIn);
  if (error) return null;
  return data?.signedUrl ?? null;
}

export async function updateWorkspaceProfile(
  workspaceId: string,
  input: WorkspaceProfileInput,
): Promise<void> {
  const { error } = await workspaceSupabase.rpc("update_workspace_profile", {
    p_workspace_id: workspaceId,
    p_display_name: input.display_name,
    p_crn: input.crn,
    p_specialty: input.specialty,
    p_bio: input.bio,
  });
  if (error) throw new Error(error.message);
}

export async function updateWorkspacePortal(
  workspaceId: string,
  input: WorkspacePortalInput,
): Promise<void> {
  const { error } = await workspaceSupabase.rpc("update_workspace_portal", {
    p_workspace_id: workspaceId,
    p_portal_accent: input.portal_accent,
    p_portal_welcome: input.portal_welcome_msg,
    p_portal_tabs: input.portal_tabs,
  });
  if (error) throw new Error(error.message);
}

export async function updateWorkspaceName(workspaceId: string, name: string): Promise<void> {
  const trimmed = name.trim();
  if (!trimmed || trimmed.length > 120) throw new Error("Nome deve ter entre 1 e 120 caracteres.");
  const { error } = await workspaceSupabase.rpc("update_workspace_name", {
    p_workspace_id: workspaceId,
    p_name: trimmed,
  });
  if (error) throw new Error(error.message);
}

export async function fetchWorkspaceMembers(workspaceId: string): Promise<WorkspaceMemberInfo[]> {
  const { data, error } = await workspaceSupabase.rpc("list_workspace_members", {
    p_workspace_id: workspaceId,
  });
  if (error) throw new Error(error.message);
  return (data ?? []) as WorkspaceMemberInfo[];
}

export const ROLE_LABELS: Record<string, string> = {
  owner: "Owner",
  nutritionist: "Nutricionista",
  assistant: "Assistente",
};

export const STATUS_LABELS: Record<string, string> = {
  active: "Ativo",
  invited: "Convite pendente",
  suspended: "Suspenso",
};
