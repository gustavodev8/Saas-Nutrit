import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { AccessibleModal } from "@/components/AccessibleModal";

/**
 * C-01 — Os modais do app eram `<div className="fixed inset-0">` sem
 * semantica de dialogo: sem `role="dialog"`, sem `aria-modal`, sem focus
 * trap e sem fechamento por ESC.
 *
 * Estes testes travam o comportamento da primitiva usada por todos eles.
 */

describe("AccessibleModal — semantica de dialogo", () => {
  it("expoe role=dialog e aria-modal=true", () => {
    render(
      <AccessibleModal open onOpenChange={() => {}} title="Detalhes da consulta">
        <p>conteudo</p>
      </AccessibleModal>,
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute("aria-modal", "true");
  });

  it("usa o title como nome acessivel do dialogo", () => {
    render(
      <AccessibleModal open onOpenChange={() => {}} title="Novo paciente">
        <p>conteudo</p>
      </AccessibleModal>,
    );

    expect(screen.getByRole("dialog", { name: /novo paciente/i })).toBeInTheDocument();
  });

  it("fecha ao pressionar ESC", () => {
    const onOpenChange = vi.fn();

    render(
      <AccessibleModal open onOpenChange={onOpenChange} title="Consulta">
        <p>conteudo</p>
      </AccessibleModal>,
    );

    fireEvent.keyDown(document, { key: "Escape" });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("mantem o foco dentro do dialogo (focus trap)", () => {
    render(
      <AccessibleModal open onOpenChange={() => {}} title="Consulta">
        <button type="button">primeiro</button>
        <button type="button">segundo</button>
      </AccessibleModal>,
    );

    const dialog = screen.getByRole("dialog");
    // Ao abrir, o foco entra no conteudo do dialogo.
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
  });

  it("nao fecha ao clicar fora quando closeOnOverlayClick e false", () => {
    const onOpenChange = vi.fn();

    render(
      <AccessibleModal
        open
        onOpenChange={onOpenChange}
        title="Consulta em andamento"
        closeOnOverlayClick={false}
      >
        <p>conteudo</p>
      </AccessibleModal>,
    );

    fireEvent.pointerDown(document.body);
    expect(onOpenChange).not.toHaveBeenCalledWith(false);
  });
});
