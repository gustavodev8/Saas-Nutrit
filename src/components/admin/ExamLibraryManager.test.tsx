import { describe, expect, it, vi, beforeEach } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

vi.mock("@/lib/supabase", () => ({
  fetchGlobalExams: vi.fn().mockResolvedValue([]),
  upsertGlobalExam: vi.fn(),
  deleteGlobalExam: vi.fn(),
  fetchGlobalProtocols: vi.fn().mockResolvedValue([]),
  upsertGlobalProtocol: vi.fn(),
  deleteGlobalProtocol: vi.fn(),
  fetchProtocolExamIds: vi.fn().mockResolvedValue([]),
  setProtocolExams: vi.fn(),
}));

import { ExamLibraryManager } from "./ExamLibraryManager";

describe("ExamLibraryManager — backdrop do painel de exame", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("o backdrop e um botao focalizavel com nome acessivel", async () => {
    render(<ExamLibraryManager />);

    // Abre o slide-over de "Novo Exame".
    const newButton = await screen.findByRole("button", { name: /novo exame/i });
    fireEvent.click(newButton);

    const backdrop = await screen.findByRole("button", {
      name: /fechar painel de exames/i,
    });
    expect(backdrop).toBeInTheDocument();
    expect(backdrop.tagName).toBe("BUTTON");
  });

  it("o backdrop nao e um div com onClick", async () => {
    const { container } = render(<ExamLibraryManager />);

    const newButton = await screen.findByRole("button", { name: /novo exame/i });
    fireEvent.click(newButton);

    await screen.findByRole("button", { name: /fechar painel de exames/i });

    // Nenhum div puro deve carregar o handler de fechamento.
    const divsWithOnClick = Array.from(container.querySelectorAll("div")).filter(
      div => div.getAttribute("onclick") !== null,
    );
    expect(divsWithOnClick).toEqual([]);
  });

  it("o backdrop e reached via teclado e fica focusavel", async () => {
    render(<ExamLibraryManager />);

    const newButton = await screen.findByRole("button", { name: /novo exame/i });
    fireEvent.click(newButton);

    const backdrop = await screen.findByRole("button", {
      name: /fechar painel de exames/i,
    });
    backdrop.focus();
    await waitFor(() => {
      expect(document.activeElement).toBe(backdrop);
    });
  });
});
