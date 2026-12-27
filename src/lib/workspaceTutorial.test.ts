import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/workspaceSupabase", () => ({ workspaceSupabase: {} }));
vi.mock("@/lib/workspaceSettings", () => ({ fetchWorkspaceInfo: vi.fn() }));

import {
  CHAPTERS,
  chapterRoute,
  doneChapters,
  loadTutorialState,
  nextChapter,
  pickGuideStep,
  saveTutorialState,
  type TutorialProgress,
} from "@/lib/workspaceTutorial";

const EMPTY: TutorialProgress = {
  profile: false,
  patient: false,
  consultation: false,
  measurement: false,
  meal_plan: false,
  patientId: null,
};

describe("tutorial do workspace", () => {
  beforeEach(() => localStorage.clear());

  it("segue a ordem dos capítulos", () => {
    expect(CHAPTERS.map((c) => c.id)).toEqual([
      "profile",
      "patient",
      "consultation",
      "measurement",
      "meal_plan",
    ]);
  });

  it("aponta o primeiro capítulo não concluído e não pulado", () => {
    expect(nextChapter(EMPTY, [])?.id).toBe("profile");
    expect(nextChapter({ ...EMPTY, profile: true }, ["patient"])?.id).toBe("consultation");
    const all = {
      ...EMPTY,
      profile: true,
      patient: true,
      consultation: true,
      measurement: true,
      meal_plan: true,
    };
    expect(nextChapter(all, [])).toBeNull();
    expect(doneChapters(all)).toHaveLength(5);
  });

  it("leva ao paciente nos capítulos da ficha, e à lista quando não há paciente", () => {
    const consultation = CHAPTERS[2];
    expect(chapterRoute(consultation, { ...EMPTY, patientId: 7 })).toBe(
      "/workspace/patients/7?tab=consultas",
    );
    expect(chapterRoute(consultation, EMPTY)).toBe("/workspace/patients");
  });

  it("usa o passo mais avançado que está visível na tela", () => {
    const steps = CHAPTERS[2].steps;
    const visible = (targets: string[]) => (target: string) => targets.includes(target);
    expect(pickGuideStep(steps, visible(["tab-consultas"]))?.target).toBe("tab-consultas");
    expect(pickGuideStep(steps, visible(["tab-consultas", "consultation-new"]))?.target).toBe(
      "consultation-new",
    );
    expect(pickGuideStep(steps, visible([]))).toBeNull();
  });

  it("guarda o que já foi visto, por workspace", () => {
    expect(loadTutorialState("ws")).toBeNull();
    saveTutorialState("ws", {
      welcomed: true,
      dismissed: false,
      skipped: [],
      celebrated: ["profile"],
      tipsSeen: [],
    });
    expect(loadTutorialState("ws")?.celebrated).toEqual(["profile"]);
    expect(loadTutorialState("outro")).toBeNull();
  });

  it("ignora um estado salvo corrompido", () => {
    localStorage.setItem("workspace_tutorial_ws", "{quebrado");
    expect(loadTutorialState("ws")).toBeNull();
  });
});
