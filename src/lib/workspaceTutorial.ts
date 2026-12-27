import { fetchWorkspaceInfo } from "@/lib/workspaceSettings";
import { workspaceSupabase } from "@/lib/workspaceSupabase";

export type ChapterId = "profile" | "patient" | "consultation" | "measurement" | "meal_plan";

export interface GuideStep {
  /** Valor do atributo `data-tour` do elemento destacado. */
  target: string;
  title: string;
  text: string;
}

export interface Chapter {
  id: ChapterId;
  title: string;
  summary: string;
  badge: string;
  steps: GuideStep[];
}

export const CHAPTERS: Chapter[] = [
  {
    id: "profile",
    title: "Complete o seu perfil",
    summary: "Seu nome e CRN aparecem nos PDFs que o paciente recebe.",
    badge: "Perfil pronto",
    steps: [
      {
        target: "profile-form",
        title: "Quem assina os documentos",
        text: "Preencha o nome de exibição e o CRN e clique em Salvar perfil.",
      },
    ],
  },
  {
    id: "patient",
    title: "Cadastre o primeiro paciente",
    summary: "Só o nome é obrigatório. O resto você completa depois.",
    badge: "Primeiro paciente",
    steps: [
      {
        target: "patient-form",
        title: "Novo paciente",
        text: "Digite o nome e clique em Adicionar paciente.",
      },
    ],
  },
  {
    id: "consultation",
    title: "Registre a primeira consulta",
    summary: "O histórico de atendimentos fica na ficha do paciente.",
    badge: "Primeira consulta",
    steps: [
      {
        target: "tab-consultas",
        title: "Aba Consultas",
        text: "Abra as consultas deste paciente.",
      },
      {
        target: "consultation-new",
        title: "Nova consulta",
        text: "Clique para registrar o atendimento.",
      },
      {
        target: "consultation-form",
        title: "Dados da consulta",
        text: "Informe data e tipo e salve. Pode ser uma consulta agendada.",
      },
    ],
  },
  {
    id: "measurement",
    title: "Faça a primeira avaliação",
    summary: "Peso e medidas viram gráficos de evolução.",
    badge: "Primeira avaliação",
    steps: [
      {
        target: "tab-medidas",
        title: "Aba Medidas",
        text: "É aqui que ficam as avaliações físicas.",
      },
      {
        target: "measurement-form",
        title: "Peso e medidas",
        text: "Informe data, peso e altura, avance pelas etapas e salve.",
      },
    ],
  },
  {
    id: "meal_plan",
    title: "Monte o primeiro plano alimentar",
    summary: "Refeições, alimentos e macros calculados.",
    badge: "Primeiro plano",
    steps: [
      { target: "tab-planos", title: "Aba Planos", text: "Aqui ficam as dietas deste paciente." },
      { target: "plan-new", title: "Novo plano", text: "Clique para abrir o editor de refeições." },
      {
        target: "meal-plan-form",
        title: "Editor do plano",
        text: "Dê um título, adicione alimentos e salve o plano.",
      },
    ],
  },
];

export interface TutorialProgress extends Record<ChapterId, boolean> {
  patientId: number | null;
}

export interface TutorialState {
  welcomed: boolean;
  dismissed: boolean;
  skipped: ChapterId[];
  celebrated: ChapterId[];
  tipsSeen: string[];
}

const PATIENT_TABS: Partial<Record<ChapterId, string>> = {
  consultation: "consultas",
  measurement: "medidas",
  meal_plan: "planos",
};

export function doneChapters(progress: TutorialProgress): ChapterId[] {
  return CHAPTERS.filter((chapter) => progress[chapter.id]).map((chapter) => chapter.id);
}

export function nextChapter(progress: TutorialProgress, skipped: ChapterId[]): Chapter | null {
  return CHAPTERS.find((c) => !progress[c.id] && !skipped.includes(c.id)) ?? null;
}

export function chapterRoute(chapter: Chapter, progress: TutorialProgress): string {
  if (chapter.id === "profile") return "/workspace/configuracoes?tab=perfil";
  const tab = PATIENT_TABS[chapter.id];
  if (!tab || !progress.patientId) return "/workspace/patients";
  return `/workspace/patients/${progress.patientId}?tab=${tab}`;
}

/** O passo mais avançado cujo elemento está na tela: o guia acompanha a pessoa. */
export function pickGuideStep(
  steps: GuideStep[],
  isVisible: (target: string) => boolean,
): GuideStep | null {
  for (let index = steps.length - 1; index >= 0; index -= 1) {
    if (isVisible(steps[index].target)) return steps[index];
  }
  return null;
}

const storageKey = (workspaceId: string) => `workspace_tutorial_${workspaceId}`;

export function loadTutorialState(workspaceId: string): TutorialState | null {
  try {
    const raw = localStorage.getItem(storageKey(workspaceId));
    return raw ? (JSON.parse(raw) as TutorialState) : null;
  } catch {
    return null;
  }
}

export function saveTutorialState(workspaceId: string, state: TutorialState): void {
  try {
    localStorage.setItem(storageKey(workspaceId), JSON.stringify(state));
  } catch {
    // Sem armazenamento (modo privado): o tutorial só não é lembrado.
  }
}

export async function fetchTutorialProgress(workspaceId: string): Promise<TutorialProgress> {
  const anyRow = (table: string) =>
    workspaceSupabase.from(table).select("id").eq("workspace_id", workspaceId).limit(1);

  const [info, patients, consultations, measurements, plans] = await Promise.all([
    fetchWorkspaceInfo(workspaceId),
    workspaceSupabase
      .from("patients")
      .select("id")
      .eq("workspace_id", workspaceId)
      .is("archived_at", null)
      .order("id", { ascending: false })
      .limit(1),
    anyRow("workspace_consultations"),
    anyRow("measurements"),
    anyRow("meal_plans"),
  ]);

  const failed = [patients, consultations, measurements, plans].find((result) => result.error);
  if (failed?.error) throw new Error(failed.error.message);

  const patientId = (patients.data?.[0] as { id: number } | undefined)?.id ?? null;
  return {
    profile: Boolean(info.display_name?.trim() && info.crn?.trim()),
    patient: patientId !== null,
    consultation: (consultations.data?.length ?? 0) > 0,
    measurement: (measurements.data?.length ?? 0) > 0,
    meal_plan: (plans.data?.length ?? 0) > 0,
    patientId,
  };
}
