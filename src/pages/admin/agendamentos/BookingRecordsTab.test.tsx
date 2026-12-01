import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { BookingRecordsTab } from "./BookingRecordsTab";
import type { ConsultationRecord } from "@/lib/supabase";

const RECORD: ConsultationRecord = {
  id: 42,
  session_number: 1,
  notes: "Anamnese inicial",
  weight: 70,
  height: 175,
  created_at: "2026-01-15T12:00:00.000Z",
} as ConsultationRecord;

function renderTab(overrides: Partial<React.ComponentProps<typeof BookingRecordsTab>> = {}) {
  const props = {
    loading: false,
    records: [RECORD],
    editingRecordId: null,
    confirmDeleteId: null,
    editNotes: "",
    setEditNotes: vi.fn(),
    editNextSteps: "",
    setEditNextSteps: vi.fn(),
    editNextReturn: "",
    setEditNextReturn: vi.fn(),
    editFiles: [],
    setEditFiles: vi.fn(),
    editNewFiles: [],
    setEditNewFiles: vi.fn(),
    savingEdit: false,
    onOpenRecord: vi.fn(),
    onEditRecord: vi.fn(),
    onCancelEdit: vi.fn(),
    onRequestDelete: vi.fn(),
    onCancelDelete: vi.fn(),
    onConfirmDelete: vi.fn(),
    onSaveEdit: vi.fn(),
    onInvalidFiles: vi.fn(),
    ...overrides,
  };

  return { props, ...render(<BookingRecordsTab {...props} />) };
}

describe("BookingRecordsTab — acessibilidade da linha do prontuario", () => {
  it("a linha do prontuario e focavel e responde a Enter", () => {
    const { props } = renderTab();

    const row = screen.getByRole("button", { name: /ver detalhes de consulta inicial/i });
    expect(row).toHaveAttribute("tabindex", "0");

    fireEvent.keyDown(row, { key: "Enter" });
    expect(props.onOpenRecord).toHaveBeenCalledWith(RECORD);
  });

  it("a linha do prontuario responde a Espaco", () => {
    const { props } = renderTab();

    const row = screen.getByRole("button", { name: /ver detalhes de consulta inicial/i });
    fireEvent.keyDown(row, { key: " " });
    expect(props.onOpenRecord).toHaveBeenCalledWith(RECORD);
  });

  it("botoes de acao dentro da linha nao abrem o prontuario", () => {
    const { props } = renderTab();

    fireEvent.click(screen.getByRole("button", { name: /editar prontuário/i }));
    expect(props.onEditRecord).toHaveBeenCalledWith(RECORD);
    expect(props.onOpenRecord).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: /excluir prontuário/i }));
    expect(props.onRequestDelete).toHaveBeenCalledWith(42);
    expect(props.onOpenRecord).not.toHaveBeenCalled();
  });

  it("nao ha <div> com onClick — apenas elementos interativos", () => {
    const { container } = renderTab();

    const clickableDivs = Array.from(container.querySelectorAll("div")).filter(
      div => div.hasAttribute("onclick") || (div.getAttribute("role") === "button" && !div.hasAttribute("tabindex")),
    );
    expect(clickableDivs).toEqual([]);
  });
});
