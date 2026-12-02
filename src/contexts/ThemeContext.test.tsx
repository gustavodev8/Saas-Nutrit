import { describe, expect, it, vi, beforeEach } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext";

/** Consumidor que conta quantas vezes re-renderiza por mudanca de contexto. */
function ThemeProbe({ onRender }: { onRender: (value: unknown) => void }) {
  const ctx = useTheme();
  onRender(ctx);
  return (
    <span>
      {ctx.theme}:{typeof ctx.toggle}
    </span>
  );
}

describe("ThemeContext — memoizacao do valor", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("mantem a mesma identidade do objeto de contexto entre renders", () => {
    const seen: unknown[] = [];

    const { rerender } = render(
      <ThemeProvider>
        <ThemeProbe onRender={(v) => seen.push(v)} />
      </ThemeProvider>,
    );

    rerender(
      <ThemeProvider>
        <ThemeProbe onRender={(v) => seen.push(v)} />
      </ThemeProvider>,
    );

    // O provider re-renderizou, mas o valor do contexto deve ser estavel:
    // caso contrario, todo consumidor re-renderiza sem necessidade.
    expect(seen.length).toBeGreaterThanOrEqual(2);
    expect(seen[seen.length - 1]).toBe(seen[0]);
  });

  it("nao recria a funcao toggle a cada render", () => {
    const seen: unknown[] = [];

    const { rerender } = render(
      <ThemeProvider>
        <ThemeProbe onRender={(v) => seen.push(v)} />
      </ThemeProvider>,
    );

    rerender(
      <ThemeProvider>
        <ThemeProbe onRender={(v) => seen.push(v)} />
      </ThemeProvider>,
    );

    const first = seen[0] as { toggle: () => void };
    const last = seen[seen.length - 1] as { toggle: () => void };
    expect(last.toggle).toBe(first.toggle);
  });

  it("alterna o tema e propaga a mudanca aos consumidores", () => {
    function ToggleButton() {
      const { theme, toggle } = useTheme();
      return (
        <button type="button" onClick={toggle}>
          {theme}
        </button>
      );
    }

    render(
      <ThemeProvider>
        <ToggleButton />
      </ThemeProvider>,
    );

    const button = screen.getByRole("button");
    expect(button).toHaveTextContent("light");

    act(() => {
      button.click();
    });

    expect(screen.getByRole("button")).toHaveTextContent("dark");
    expect(localStorage.getItem("nutrit-theme")).toBe("dark");
  });
});
