import "@testing-library/jest-dom/vitest";
import { render, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ContentProvider, useContent } from "@/contexts/ContentContext";

vi.mock("@/lib/supabase", () => ({
  fetchContent: vi.fn(async () => null),
  saveContent: vi.fn(async () => true),
}));

/** Consumidor que registra a identidade do valor de contexto a cada render. */
function Probe({ seen }: { seen: unknown[] }) {
  seen.push(useContent());
  return null;
}

describe("ContentContext — memoizacao do valor", () => {
  it("mantem a mesma identidade do objeto de contexto entre renders", async () => {
    const seen: unknown[] = [];

    const { rerender } = render(
      <ContentProvider>
        <Probe seen={seen} />
      </ContentProvider>,
    );

    // Espera o carregamento inicial terminar (o provider altera `loading`).
    await waitFor(() => {
      const current = seen[seen.length - 1] as { loading: boolean };
      expect(current.loading).toBe(false);
    });

    const before = seen[seen.length - 1];

    rerender(
      <ContentProvider>
        <Probe seen={seen} />
      </ContentProvider>,
    );

    const after = seen[seen.length - 1];

    // O provider re-renderizou, mas o valor do contexto deve ser estavel:
    // caso contrario todo consumidor re-renderiza sem necessidade.
    expect(after).toBe(before);
  });

  it("nao recria as funcoes expostas a cada render", async () => {
    const seen: unknown[] = [];

    const { rerender } = render(
      <ContentProvider>
        <Probe seen={seen} />
      </ContentProvider>,
    );

    await waitFor(() => {
      const current = seen[seen.length - 1] as { loading: boolean };
      expect(current.loading).toBe(false);
    });

    const before = seen[seen.length - 1] as {
      updateContent: unknown;
      resetContent: unknown;
      whatsappUrl: unknown;
    };

    rerender(
      <ContentProvider>
        <Probe seen={seen} />
      </ContentProvider>,
    );

    const after = seen[seen.length - 1] as typeof before;

    expect(after.updateContent).toBe(before.updateContent);
    expect(after.resetContent).toBe(before.resetContent);
    expect(after.whatsappUrl).toBe(before.whatsappUrl);
  });
});
