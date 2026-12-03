import "@testing-library/jest-dom/vitest";
import { render, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ConsultationProvider, useConsultation } from "@/contexts/ConsultationContext";

vi.mock("@/lib/supabase", () => ({
  fetchPatient: vi.fn(async () => ({ id: 1, name: "Paciente Teste", birth_date: "1990-01-01" })),
  fetchMeasurements: vi.fn(async () => []),
  fetchAnamnesis: vi.fn(async () => null),
}));

/** Consumidor que registra a identidade do valor de contexto a cada render. */
function Probe({ seen }: { seen: unknown[] }) {
  seen.push(useConsultation());
  return null;
}

describe("ConsultationContext — memoizacao do valor", () => {
  it("mantem a mesma identidade do objeto de contexto entre renders", async () => {
    const seen: unknown[] = [];

    const { rerender } = render(
      <ConsultationProvider patientId={1}>
        <Probe seen={seen} />
      </ConsultationProvider>,
    );

    // Espera o carregamento inicial terminar (o provider altera `isLoading`).
    await waitFor(() => {
      const current = seen[seen.length - 1] as { isLoading: boolean };
      expect(current.isLoading).toBe(false);
    });

    const before = seen[seen.length - 1];

    rerender(
      <ConsultationProvider patientId={1}>
        <Probe seen={seen} />
      </ConsultationProvider>,
    );

    expect(seen[seen.length - 1]).toBe(before);
  });

  it("nao recria as funcoes expostas a cada render", async () => {
    const seen: unknown[] = [];

    const { rerender } = render(
      <ConsultationProvider patientId={1}>
        <Probe seen={seen} />
      </ConsultationProvider>,
    );

    await waitFor(() => {
      const current = seen[seen.length - 1] as { isLoading: boolean };
      expect(current.isLoading).toBe(false);
    });

    const before = seen[seen.length - 1] as {
      invalidate: unknown;
      setMeasurement: unknown;
      setAnamnesis: unknown;
    };

    rerender(
      <ConsultationProvider patientId={1}>
        <Probe seen={seen} />
      </ConsultationProvider>,
    );

    const after = seen[seen.length - 1] as typeof before;

    expect(after.invalidate).toBe(before.invalidate);
    expect(after.setMeasurement).toBe(before.setMeasurement);
    expect(after.setAnamnesis).toBe(before.setAnamnesis);
  });
});
