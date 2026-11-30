import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  fetchWorkspaceTrainingPlanById,
  publishWorkspaceTrainingToPortal,
  unpublishWorkspaceTrainingFromPortal,
} from "./workspaceTraining";

const mocks = vi.hoisted(() => ({
  rpc: vi.fn(),
  from: vi.fn(),
  select: vi.fn(),
  eq: vi.fn(),
  maybeSingle: vi.fn(),
}));

vi.mock("@/lib/workspaceSupabase", () => ({
  workspaceSupabase: { rpc: mocks.rpc, from: mocks.from },
}));

describe("workspaceTraining portal publish", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.rpc.mockResolvedValue({ data: null, error: null });
    const chain = { select: mocks.select, eq: mocks.eq, maybeSingle: mocks.maybeSingle };
    mocks.from.mockReturnValue(chain);
    mocks.select.mockReturnValue(chain);
    mocks.eq.mockReturnValue(chain);
    mocks.maybeSingle.mockResolvedValue({ data: null, error: null });
  });

  it("publishes via the atomic RPC with the plan id", async () => {
    await publishWorkspaceTrainingToPortal(12);
    expect(mocks.rpc).toHaveBeenCalledWith("publish_workspace_training_to_portal", { p_plan_id: 12 });
  });

  it("surfaces publish RPC errors", async () => {
    mocks.rpc.mockResolvedValueOnce({ data: null, error: { message: "Acesso negado." } });
    await expect(publishWorkspaceTrainingToPortal(12)).rejects.toThrow("Acesso negado.");
  });

  it("unpublishes via the RPC with the plan id", async () => {
    await unpublishWorkspaceTrainingFromPortal(5);
    expect(mocks.rpc).toHaveBeenCalledWith("unpublish_workspace_training_from_portal", { p_plan_id: 5 });
  });

  it("surfaces unpublish RPC errors", async () => {
    mocks.rpc.mockResolvedValueOnce({ data: null, error: { message: "Plano de treino não encontrado." } });
    await expect(unpublishWorkspaceTrainingFromPortal(5)).rejects.toThrow("Plano de treino não encontrado.");
  });

  it("fetches a single plan scoped to workspace and id", async () => {
    mocks.maybeSingle.mockResolvedValueOnce({
      data: { id: 9, workspace_id: "ws-a", patient_id: 3, name: "Hipertrofia", published_at: null },
      error: null,
    });
    const plan = await fetchWorkspaceTrainingPlanById("ws-a", 9);
    expect(mocks.from).toHaveBeenCalledWith("workspace_training_plans");
    expect(mocks.eq).toHaveBeenNthCalledWith(1, "workspace_id", "ws-a");
    expect(mocks.eq).toHaveBeenNthCalledWith(2, "id", 9);
    expect(plan?.id).toBe(9);
  });

  it("returns null when the plan is absent", async () => {
    const plan = await fetchWorkspaceTrainingPlanById("ws-a", 404);
    expect(plan).toBeNull();
  });
});
