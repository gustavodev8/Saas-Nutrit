import "@testing-library/jest-dom/vitest";
import { render, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";

vi.mock("@/lib/supabase", () => ({
  supabase: {
    from: () => ({
      select: () => ({
        eq: () => ({
          maybeSingle: async () => ({ data: null, error: null }),
        }),
      }),
    }),
    auth: {
      getSession: async () => ({ data: { session: null } }),
      onAuthStateChange: () => ({
        data: { subscription: { unsubscribe: vi.fn() } },
      }),
      signInWithPassword: vi.fn(),
      signOut: vi.fn(async () => ({ error: null })),
      updateUser: vi.fn(),
    },
  },
}));

/** Consumidor que registra a identidade do valor de contexto a cada render. */
function Probe({ seen }: { seen: unknown[] }) {
  seen.push(useAuth());
  return null;
}

describe("AuthContext — memoizacao do valor", () => {
  it("mantem a mesma identidade do objeto de contexto entre renders", async () => {
    const seen: unknown[] = [];

    const { rerender } = render(
      <AuthProvider>
        <Probe seen={seen} />
      </AuthProvider>,
    );

    // Espera a resolucao da sessao (o provider altera `authReady`).
    await waitFor(() => {
      const current = seen[seen.length - 1] as { authReady: boolean };
      expect(current.authReady).toBe(true);
    });

    const before = seen[seen.length - 1];

    rerender(
      <AuthProvider>
        <Probe seen={seen} />
      </AuthProvider>,
    );

    expect(seen[seen.length - 1]).toBe(before);
  });

  it("nao recria as funcoes expostas a cada render", async () => {
    const seen: unknown[] = [];

    const { rerender } = render(
      <AuthProvider>
        <Probe seen={seen} />
      </AuthProvider>,
    );

    await waitFor(() => {
      const current = seen[seen.length - 1] as { authReady: boolean };
      expect(current.authReady).toBe(true);
    });

    const before = seen[seen.length - 1] as {
      login: unknown;
      logout: unknown;
      changePassword: unknown;
    };

    rerender(
      <AuthProvider>
        <Probe seen={seen} />
      </AuthProvider>,
    );

    const after = seen[seen.length - 1] as typeof before;

    expect(after.login).toBe(before.login);
    expect(after.logout).toBe(before.logout);
    expect(after.changePassword).toBe(before.changePassword);
  });
});
