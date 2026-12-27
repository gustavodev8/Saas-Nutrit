import { render, fireEvent } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useUnsavedChangesGuard } from "./useUnsavedChangesGuard";

function Screen({ dirty }: { dirty: boolean }) {
  useUnsavedChangesGuard(dirty);
  return <a href="/outra-tela">Sair</a>;
}

describe("useUnsavedChangesGuard", () => {
  afterEach(() => vi.restoreAllMocks());

  it("bloqueia o link quando há alterações e a pessoa cancela", () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    const { getByText } = render(<Screen dirty />);
    expect(fireEvent.click(getByText("Sair"))).toBe(false);
    expect(confirm).toHaveBeenCalledOnce();
  });

  it("não pergunta nada sem alterações", () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    const { getByText } = render(<Screen dirty={false} />);
    fireEvent.click(getByText("Sair"));
    expect(confirm).not.toHaveBeenCalled();
  });
});
